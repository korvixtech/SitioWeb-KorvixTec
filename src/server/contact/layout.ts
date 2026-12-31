/** Diseño común de los correos. Sin imágenes: pesan poco y tienen menos riesgo de caer en spam. */
export interface EmailContent { subject: string; html: string; text: string; replyTo?: string }

export const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const button = (href: string, label: string, color: string) =>
  `<a href="${escapeHtml(href)}" style="display:inline-block;margin:0 8px 8px 0;padding:13px 22px;border-radius:999px;background:${color};color:#ffffff;font-weight:700;font-size:15px;text-decoration:none">${escapeHtml(label)}</a>`;

export const note = (label: string, value: string) =>
  `<tr><td style="padding:14px 32px 4px"><p style="margin:0 0 8px;font-size:14px;color:#6e6480">${escapeHtml(label)}</p><div style="padding:16px 18px;border-radius:14px;background:#fbf6f0;font-size:15px;line-height:1.6;white-space:pre-line;word-break:break-word">${escapeHtml(value)}</div></td></tr>`;

interface Layout { lang: string; subject: string; preview: string; eyebrow: string; heading: string; content: string; footer: string }

/** `content` es HTML ya escapado, en filas de tabla (<tr>). */
export const layout = ({ lang, subject, preview, eyebrow, heading, content, footer }: Layout) => `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(subject)}</title></head>
<body style="margin:0;padding:0;background:#fbf6f0;font-family:Manrope,'Segoe UI',Arial,sans-serif;color:#170433">
<div style="display:none;max-height:0;overflow:hidden">${escapeHtml(preview.slice(0, 120))}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fbf6f0"><tr><td align="center" style="padding:28px 14px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:20px;overflow:hidden">
<tr><td style="padding:26px 32px;background:#2b0859;color:#ffffff;font-size:22px;font-weight:700;letter-spacing:-.03em">KorvixTec<span style="color:#ff2e54">.</span></td></tr>
<tr><td style="padding:32px 32px 8px"><p style="margin:0 0 6px;font-size:14px;color:#6e6480">${escapeHtml(eyebrow)}</p><h1 style="margin:0;font-size:26px;line-height:1.2;letter-spacing:-.03em">${escapeHtml(heading)}</h1></td></tr>
${content}
<tr><td style="padding:16px 32px 22px;border-top:1px solid #e9e3ee;font-size:13px;line-height:1.5;color:#6e6480">${escapeHtml(footer)}</td></tr>
</table></td></tr></table></body></html>`;
