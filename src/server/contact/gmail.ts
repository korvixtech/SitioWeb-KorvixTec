import { createTransport } from 'nodemailer';
import type { EmailContent } from './layout';

export interface GmailRuntime { user?: string; appPassword?: string }

/** Envía desde la cuenta de Gmail de la empresa. No necesita dominio propio. Devuelve false si no está configurado. */
export async function sendWithGmail(email: EmailContent, to: string, { user, appPassword }: GmailRuntime): Promise<boolean> {
  if (!user || !appPassword) return false;
  const transport = createTransport({
    host: 'smtp.gmail.com', port: 465, secure: true,
    // Google muestra la contraseña de aplicación con espacios
    auth: { user, pass: appPassword.replace(/\s/g, '') },
    connectionTimeout: 7_000, greetingTimeout: 7_000, socketTimeout: 9_000,
  });
  await transport.sendMail({
    from: { name: 'KorvixTec', address: user }, to,
    replyTo: email.replyTo, subject: email.subject, html: email.html, text: email.text,
  });
  return true;
}
