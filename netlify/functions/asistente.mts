/**
 * Asistente con Claude (opcional). Se activa con PUBLIC_ASSISTANT_API=true y ANTHROPIC_API_KEY en Netlify.
 * Si algo falla responde con un error y el sitio usa sus reglas locales.
 */
import Anthropic from '@anthropic-ai/sdk';
import { extras } from '../../src/data/extras';
import { formatPrice, plans } from '../../src/data/plans';

const MAX_MESSAGES = 9;
const MAX_CHARS = 1200;
const planIds = plans.map((p) => p.id as string);
const extraIds = extras.map((e) => e.id);

const schema = {
  type: 'object',
  additionalProperties: false,
  required: ['reply', 'plan', 'extras'],
  properties: {
    reply: { type: 'string', description: 'Respuesta para el cliente, en texto plano, de 1 a 3 frases.' },
    plan: { type: 'string', enum: [...planIds, 'ninguno'], description: 'Plan recomendado, o "ninguno" si falta información.' },
    extras: { type: 'array', items: { type: 'string', enum: extraIds }, description: 'Funciones adicionales que el cliente pidió.' },
  },
};

const catalog = [
  'PLANES (precio en soles):',
  ...plans.map((p) => `- ${p.id}: ${p.name.es}. ${p.price === null ? 'Precio a cotizar' : `${p.from ? 'Desde ' : ''}${formatPrice(p.price)}`}. Incluye: ${p.includes.map((x) => x.es).join('; ')}.`),
  'FUNCIONES ADICIONALES:',
  ...extras.map((e) => `- ${e.id}: ${e.name.es}, ${formatPrice(e.price)}${e.unit ? ` por ${e.unit.es}` : ''}. Disponible en: ${e.plans === 'all' ? 'todos los planes' : e.plans.join(', ')}.`),
].join('\n');

const system = `Eres el asistente de ventas de KorvixTec, una consultora de software en Trujillo, Perú. Ayudas a dueños de negocios a elegir un plan.

Escribe de tú, con frases cortas y sin tecnicismos. Recomienda el plan más económico que resuelva lo que el cliente describe. Si no sabes a qué se dedica o qué busca, haz una sola pregunta. Usa solo los precios y funciones del catálogo: no ofrezcas descuentos, plazos ni garantías que no estén ahí. Si piden algo fuera del catálogo o ajeno a KorvixTec, dilo y ofrece la página de contacto. Los precios son referenciales y un asesor los confirma.

${catalog}`;

const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

type Message = { role: 'user' | 'assistant'; content: string };

/** Solo acepta turnos alternados que empiezan y terminan con el usuario. */
function parseMessages(value: unknown): Message[] | null {
  if (!Array.isArray(value) || value.length === 0 || value.length > MAX_MESSAGES) return null;
  const valid = value.every((m) => (m?.role === 'user' || m?.role === 'assistant') && typeof m.content === 'string' && m.content.trim() && m.content.length <= MAX_CHARS);
  if (!valid) return null;
  const messages = value.map(({ role, content }) => ({ role, content })) as Message[];
  while (messages[0]?.role === 'assistant') messages.shift();
  const alternates = messages.every((m, i) => m.role === (i % 2 === 0 ? 'user' : 'assistant'));
  return alternates && messages.at(-1)?.role === 'user' ? messages : null;
}

export default async (request: Request) => {
  if (request.method !== 'POST') return json({ error: 'method' }, 405);
  if (!process.env.ANTHROPIC_API_KEY) return json({ error: 'disabled' }, 503);

  const body = await request.json().catch(() => null) as { lang?: string; messages?: unknown } | null;
  const messages = parseMessages(body?.messages);
  if (!messages) return json({ error: 'input' }, 400);

  const client = new Anthropic({ timeout: 22_000, maxRetries: 0 });
  try {
    const response = await client.beta.messages.create({
      model: process.env.ASSISTANT_MODEL || 'claude-opus-5-6',
      max_tokens: 2000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: { effort: 'low', format: { type: 'json_schema', schema } },
      system: `${system}\n\nResponde en ${body?.lang === 'en' ? 'inglés' : 'español'}.`,
      messages,
    });
    if (response.stop_reason !== 'end_turn') return json({ error: response.stop_reason }, 502);

    const text = response.content.flatMap((block) => (block.type === 'text' ? [block.text] : [])).join('');
    const data = JSON.parse(text) as { reply?: unknown; plan?: unknown; extras?: unknown };
    if (typeof data.reply !== 'string' || !data.reply.trim()) return json({ error: 'format' }, 502);
    return json({
      reply: data.reply.trim().slice(0, 1000),
      plan: planIds.includes(String(data.plan)) ? data.plan : null,
      extras: Array.isArray(data.extras) ? data.extras.filter((e) => extraIds.includes(e)) : [],
    });
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) return json({ error: 'busy' }, 429);
    console.error('asistente:', error instanceof Anthropic.APIError ? error.status : error instanceof Error ? error.name : 'error');
    return json({ error: 'unavailable' }, 502);
  }
};

export const config = {
  path: '/api/asistente',
  rateLimit: { windowLimit: 12, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
