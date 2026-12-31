import { extras } from '@/data/extras';
import { comparisons, glossary, topics, type Topic } from '@/data/knowledge';
import { formatPrice, plans } from '@/data/plans';
import type { PlanId } from '@/data/types';
import { useTranslations, type Lang } from '@/i18n';
import { computeQuote, extrasFor, getPlan, totalLabel } from '@/lib/quote';
import { search } from './search';

export interface AssistantLink { href: string; label: string }
export interface AssistantReply { reply: string; plan: PlanId | null; extras: string[]; link?: AssistantLink }

/** Palabras clave (sin tildes, ES + EN) con su peso. */
const PLAN_WORDS: Record<PlanId, [RegExp, number][]> = {
  tienda: [[/\b(tiendas?|e-?commerce|carrito|catalogos?|online store|shop|cart|catalog)\b/, 4], [/\b(vend(er|o|emos)|ventas? (en linea|online|por internet)|sell(ing)?)\b/, 3], [/\b(productos?|ropa|pedidos?|products?|clothes|orders?)\b/, 1]],
  landing: [[/\b(landing|una sola pagina|una pagina de|one[- ]page|single page)\b/, 5], [/\b(campanas?|promocionar|captar|anuncios?|campaign|leads?)\b/, 2]],
  web: [[/\b(paginas? web|sitio( web)?|web corporativa|website|web ?site)\b/, 4], [/\b(web|corporativ[ao]|informativa|presencia)\b/, 2]],
  tarjeta: [[/\b(tarjetas?( virtual(es)?| digital(es)?| de presentacion)|virtual cards?|business cards?|digital cards?)\b/, 6], [/\bqr\b/, 2]],
  crm: [[/\bcrm\b/, 6], [/\b(prospectos|oportunidades|seguimiento (de|a) (clientes|ventas)|follow[- ]?up|customer tracking)\b/, 3]],
  sistema: [[/\b(sistemas?|erp|intranet|software|system)\b/, 4], [/\b(inventarios?|almacen|stock|reservas?|citas|planillas?|excel|caja|matriculas?|inventory|bookings?|appointments?|warehouse)\b/, 4]],
  app: [[/\b(app|apps|aplicacion(es)?( movil(es)?)?|ios|android|play store|mobile app)\b/, 5]],
};

const EXTRA_WORDS: Record<string, RegExp> = {
  pagos: /\b(pasarela|yape|plin|pago con tarjeta|pagos? en linea|cobrar|visa|payment gateway|card payments?)\b/,
  delivery: /\b(delivery|reparto|envios?|shipping)\b/,
  cupones: /\b(cupones|descuentos|coupons|discounts)\b/,
  inventario: /\b(inventario|stock|inventory)\b/,
  reportes: /\b(reportes?|estadisticas|reports?)\b/,
  factura: /\b(factura(cion|s)?|boletas?|sunat|invoic(e|es|ing))\b/,
  blog: /\b(blog|noticias|articulos|news)\b/,
  multi: /\b(ingles|idiomas|bilingue|english|languages?|bilingual)\b/,
  ads: /\b(publicidad|anuncios|ads|advertising)\b/,
  analytics: /\b(analytics|pixel|metricas)\b/,
  mant: /\b(mantenimiento|maintenance)\b/,
  roles: /\b(roles|permisos|permissions)\b/,
  waapi: /\b(respuestas? automaticas?|chatbot|bot)\b/,
  push: /\b(notificaciones|push|notifications)\b/,
  offline: /\b(sin internet|sin conexion|offline)\b/,
  recordatorios: /\b(recordatorios?|reminders?)\b/,
};

export const normalize = (text: string) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export function detectPlan(text: string): PlanId | null {
  let best: { id: PlanId; score: number } | null = null;
  for (const [id, words] of Object.entries(PLAN_WORDS) as [PlanId, [RegExp, number][]][]) {
    const score = words.reduce((sum, [re, w]) => sum + (re.test(text) ? w : 0), 0);
    if (score > (best?.score ?? 0)) best = { id, score };
  }
  return best && best.score >= 2 ? best.id : null;
}

export function detectExtras(text: string, plan: PlanId): string[] {
  const allowed = new Set(extrasFor(plan).map((e) => e.id));
  // En un sistema, el inventario es el propio producto, no un adicional
  return Object.entries(EXTRA_WORDS).filter(([id, re]) => allowed.has(id) && re.test(text)).map(([id]) => id);
}

const COMPARE = /\b(o|u|or|vs|versus|mejor|better|conviene|diferencias?|difference|ventajas?|desventajas?|pros|contras?|cons|advantages?|comparar|compare|sirve|vale la pena|worth)\b/;
const find = (list: Topic[], text: string) => list.find((topic) => topic.match.every((re) => re.test(text)));

/** Responde con lo que sabe el sitio (precios, servicios y data/knowledge), sin servicios externos. */
export function answer(input: string, lang: Lang, previous: PlanId | null = null): AssistantReply {
  const t = useTranslations(lang);
  const text = normalize(input);
  const mentioned = detectPlan(text);
  const say = (reply: string, plan: PlanId | null = null, list: string[] = []): AssistantReply => ({ reply, plan, extras: list });

  const fromTopic = (topic: Topic): AssistantReply => {
    const price = topic.plan && getPlan(topic.plan)?.price != null
      ? ` ${t('Precio', 'Price')}: ${totalLabel(computeQuote(topic.plan, {}), lang).toLowerCase().replace('s/', 'S/')}.`
      : '';
    const asksPrice = /\b(precio|cuesta|cuanto|costo|price|cost|how much)\b/.test(text);
    return { reply: t(topic.answer) + (asksPrice ? price : ''), plan: topic.plan ?? null, extras: [], link: topic.link && { href: topic.link.href, label: t(topic.link.label) } };
  };

  const comparison = COMPARE.test(text) && find(comparisons, text);
  if (comparison) return fromTopic(comparison);
  const topic = find(topics, text) ?? find(glossary, text);
  if (topic) return fromTopic(topic);

  if (/\b(plazos?|demoran?|tiempo|cuando (estaria|estara)|semanas|dias|how long|when|deadline|timeline)\b/.test(text))
    return say(t('El plazo depende del alcance. Un asesor te lo confirma por escrito, junto con el precio, en 48 horas.', 'The timeline depends on the scope. An advisor confirms it in writing, along with the price, within 48 hours.'), mentioned);
  if (/\b(hosting|dominio|domain|ssl|renova\w*|renew\w*)\b/.test(text))
    return say(t('La landing page, la página web y la tienda incluyen hosting y dominio gratis por un año. Después los renuevas cada año. En CRM, sistemas y apps se agregan desde S/ 60 al año.', 'The landing page, website and online store include free hosting and domain for one year. After that you renew them yearly. For CRM, systems and apps they cost from S/ 60 per year.'), mentioned);
  if (/\b(asesor|persona|llamar|telefono|contacto|contactar|humano|advisor|human|call|contact)\b/.test(text) && !mentioned)
    return say(t('Claro. Usa el botón verde de WhatsApp o la página de contacto y te responde una persona de lunes a viernes, de 9:00 a 18:00.', 'Of course. Use the green WhatsApp button or the contact page and a person will reply Monday to Friday, 9:00 to 18:00.'));
  if (/\b(soporte|garantia|support|warranty)\b/.test(text) && !mentioned)
    return say(t('Tienes 3 meses de garantía desde la entrega: corregimos sin costo los errores de lo que desarrollamos. Para cambios y revisiones continuas, el mantenimiento va desde S/ 150 al mes.', 'You get a 3-month warranty from delivery: we fix errors in what we built at no cost. For ongoing changes and checks, maintenance starts at S/ 150 per month.'));

  if (/\b(diferencia|difference|cual me conviene|which one|que plan|what plan)\b/.test(text))
    return say(t('La landing es una sola página para captar contactos (desde S/ 400). La página web tiene 4 páginas para presentar tu empresa (desde S/ 900). La tienda muestra productos y recibe pedidos por WhatsApp (desde S/ 1,500). ¿Qué quieres lograr primero?', 'The landing is a single page to get leads (from S/ 400). The website has 4 pages to present your company (from S/ 900). The store shows products and takes orders on WhatsApp (from S/ 1,500). What do you want to achieve first?'));

  const plan = mentioned ?? previous;
  if (plan) {
    const list = detectExtras(text, plan);
    if (mentioned || list.length) {
      const p = getPlan(plan)!;
      const q = computeQuote(plan, Object.fromEntries(list.map((id) => [id, 1])));
      const names = list.map((id) => t(extras.find((e) => e.id === id)!.name).toLowerCase());
      const base = t(`Para eso te conviene: ${p.name.es}. ${p.summary.es}`, `The best fit is: ${p.name.en}. ${p.summary.en}`);
      const add = names.length ? t(` Le sumaría ${names.join(', ')}.`, ` I would add ${names.join(', ')}.`) : '';
      const price = q.total === null
        ? t(' El precio depende del diseño y te lo confirma un asesor.', ' The price depends on the design and an advisor will confirm it.')
        : ` ${t('Precio', 'Price')}: ${totalLabel(q, lang).toLowerCase().replace('s/', 'S/')}.`;
      return say(base + add + price, plan, list);
    }
  }

  if (/\b(precios?|cuestan?|cuanto|costos?|tarifas?|planes|prices?|cost|how much|plans)\b/.test(text)) {
    const rows = plans.map((p) => `${t(p.name)}: ${p.price === null ? t('a cotizar', 'to be quoted') : `${p.from ? t('desde ', 'from ') : ''}${formatPrice(p.price)}`}`);
    return say(`${t('Estos son los precios de partida. El monto final depende del alcance:', 'These are the starting prices. The final amount depends on the scope:')}\n${rows.join('\n')}`);
  }
  if (/^\W*(hola|buen[oa]s|hi|hello|hey)\b/.test(text))
    return say(t('Hola. Cuéntame a qué se dedica tu negocio y qué quieres lograr, y te propongo un plan con su precio.', 'Hi. Tell me what your business does and what you want to achieve, and I will suggest a plan with its price.'));
  if (/\b(gracias|thanks|thank you)\b/.test(text))
    return say(t('Con gusto. Si quieres avanzar, envía tu cotización por WhatsApp desde el cotizador.', 'You are welcome. To move forward, send your quote on WhatsApp from the quote builder.'));

  const found = search(input, lang);
  if (found) return { ...found, plan: null, extras: [] };

  return {
    ...say(t('Eso no lo sé con certeza y prefiero no inventarte una respuesta. Una persona del equipo puede ayudarte. También puedo orientarte sobre servicios, precios, plazos o qué opción te conviene.', 'I am not certain about that and would rather not make up an answer. Someone from the team can help. I can also guide you on services, prices, timelines or which option suits you.')),
    link: { href: '/contacto', label: t('Preguntar al equipo', 'Ask the team') },
  };
}
