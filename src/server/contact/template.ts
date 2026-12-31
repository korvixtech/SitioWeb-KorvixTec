import { button, escapeHtml, layout, note, type EmailContent } from './layout';
import { buildReplies } from './replies';
import { oneLine, read, readEmail, type Submission } from './submission';

/** Aviso que recibe KorvixTec por cada solicitud del sitio. */
const LABELS: Record<string, string> = {
  name: 'Nombre', company: 'Empresa', email: 'Correo', phone: 'Teléfono',
  service: 'Le interesa', services: 'Servicios', timeline: 'Cuándo empezar', type: 'Tipo',
};
const LONG: Record<string, string> = { message: 'Mensaje', details: 'Sobre su negocio', quote: 'Cotización armada en la web' };
const TYPES: Record<string, string> = { cotizacion: 'Cotización', diagnostico: 'Diagnóstico gratuito' };

export function buildContactEmail(data: Submission): EmailContent {
  const name = oneLine(read(data, 'name')) || 'Sin nombre';
  const value = (key: string) => (key === 'type' ? TYPES[read(data, key)] ?? '' : read(data, key));
  const rows = Object.entries(LABELS).map(([key, label]) => [label, value(key)]).filter(([, v]) => v);
  const blocks = Object.entries(LONG).map(([key, label]) => [label, read(data, key)]).filter(([, v]) => v);
  const subject = oneLine(`Nueva solicitud: ${name}`);
  const replies = buildReplies(data);
  const footer = 'Los botones abren una respuesta ya escrita: revísala antes de enviarla. Prometimos responder en menos de 48 horas hábiles.';

  const actions = [
    replies.whatsapp && button(replies.whatsapp, 'Responder por WhatsApp', '#2b0859'),
    replies.mailto && button(replies.mailto, 'Responder por correo', '#e5173e'),
    replies.gmail && `<p style="margin:6px 0 0;font-size:14px;color:#6e6480">¿Estás en la computadora? <a href="${escapeHtml(replies.gmail)}" style="color:#2b0859;font-weight:600">Responder desde Gmail</a></p>`,
  ].filter(Boolean).join('');

  const content = [
    `<tr><td style="padding:16px 32px 8px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">`,
    ...rows.map(([label, v]) => `<tr><td valign="top" style="padding:11px 12px 11px 0;border-bottom:1px solid #e9e3ee;width:130px;font-size:14px;color:#6e6480">${label}</td><td style="padding:11px 0;border-bottom:1px solid #e9e3ee;font-size:15px;font-weight:600;word-break:break-word">${escapeHtml(v)}</td></tr>`),
    '</table></td></tr>',
    ...blocks.map(([label, v]) => note(label, v)),
    `<tr><td style="padding:24px 32px 26px">${actions}</td></tr>`,
  ].join('\n');

  return {
    subject,
    replyTo: readEmail(data),
    html: layout({ lang: 'es', subject, preview: blocks[0]?.[1] ?? rows.map(([, v]) => v).join(' · '), eyebrow: 'Nueva solicitud desde la web', heading: name, content, footer }),
    text: [`Nueva solicitud desde la web: ${name}`, '', ...rows.map(([label, v]) => `${label}: ${v}`), ...blocks.flatMap(([label, v]) => ['', `${label}:`, v])].join('\n'),
  };
}
