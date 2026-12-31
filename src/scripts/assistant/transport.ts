import type { PlanId } from '@/data/types';
import type { Lang } from '@/i18n';
import { extrasFor, getPlan } from '@/lib/quote';
import type { AssistantReply } from './engine';

export interface ChatMessage { role: 'user' | 'assistant'; content: string }

const API_ENABLED = import.meta.env.PUBLIC_ASSISTANT_API === 'true';
const API_ENDPOINT = import.meta.env.PUBLIC_ASSISTANT_ENDPOINT || '/api/asistente';

/** Las reglas y sus datos se descargan solo cuando alguien escribe. */
const localAnswer = async (text: string, lang: Lang, plan: PlanId | null) => (await import('./engine')).answer(text, lang, plan);

/** Pregunta a la función del servidor si está activa; si falla, responde con las reglas locales. */
export async function ask(history: ChatMessage[], lang: Lang, plan: PlanId | null): Promise<AssistantReply> {
  const last = history[history.length - 1].content;
  if (!API_ENABLED) return localAnswer(last, lang, plan);
  try {
    const res = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lang, messages: history.slice(-9) }),
      signal: AbortSignal.timeout(25_000),
    });
    if (!res.ok) throw new Error(String(res.status));
    const data = await res.json();
    if (typeof data.reply !== 'string' || !data.reply) throw new Error('formato');
    const id = getPlan(data.plan)?.id ?? null;
    const allowed = id ? extrasFor(id).map((e) => e.id) : [];
    return { reply: data.reply, plan: id, extras: allowed.filter((e) => data.extras?.includes(e)) };
  } catch {
    return localAnswer(last, lang, plan);
  }
}
