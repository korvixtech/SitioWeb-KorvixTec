import type { EmailContent } from './layout';

export interface EmailRuntime { accountId?: string; token?: string; from?: string; to?: string }

/** Envía por Cloudflare Email Sending, que firma con SPF, DKIM y DMARC del dominio. Devuelve false si no está configurado. */
export async function sendWithCloudflare(email: EmailContent, runtime: EmailRuntime): Promise<boolean> {
  const { accountId, token, from, to } = runtime;
  if (!accountId || !token || !from || !to) return false;

  const response = await fetch(`https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(accountId)}/email/sending/send`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      to,
      from: { address: from, name: 'KorvixTec Web' },
      ...(email.replyTo && { reply_to: email.replyTo }),
      subject: email.subject,
      html: email.html,
      text: email.text,
    }),
    signal: AbortSignal.timeout(8_000),
  });
  if (response.ok) return true;

  const body = await response.json().catch(() => null) as { errors?: { code: number }[] } | null;
  throw new Error(`Cloudflare Email respondió ${response.status} (código ${body?.errors?.[0]?.code ?? 'desconocido'})`);
}
