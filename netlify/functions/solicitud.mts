/**
 * Netlify llama a esta función cuando un formulario pasa su filtro de spam.
 * La solicitud ya quedó guardada en Netlify Forms, así que un fallo de correo no la pierde.
 */
import { sendWithCloudflare } from '../../src/server/contact/cloudflare-email';
import { buildConfirmation } from '../../src/server/contact/confirmation';
import { sendWithGmail } from '../../src/server/contact/gmail';
import { readEmail, type Submission } from '../../src/server/contact/submission';
import { buildContactEmail } from '../../src/server/contact/template';

export default {
  async formSubmitted(event: { data: Submission }) {
    const { env } = process;
    const gmail = { user: env.GMAIL_USER, appPassword: env.GMAIL_APP_PASSWORD };
    const client = readEmail(event.data);

    const notice = buildContactEmail(event.data);
    // Solo el motivo en los registros: no deben guardar datos del cliente
    const reason = (error: unknown) => (error as { code?: string })?.code ?? 'sin código';

    try {
      const sent = await sendWithCloudflare(notice, {
        accountId: env.CLOUDFLARE_ACCOUNT_ID, token: env.CLOUDFLARE_EMAIL_TOKEN, from: env.CONTACT_FROM, to: env.CONTACT_TO,
      }) || await sendWithGmail(notice, env.CONTACT_TO || env.GMAIL_USER || '', gmail);
      if (!sent) return console.info('solicitud: envío propio sin configurar; se usa el aviso de Netlify');
    } catch (error) {
      console.error('solicitud: falló el aviso', reason(error));
      throw new Error('No se pudo enviar el aviso de la solicitud');
    }

    // Va después del aviso: si Netlify reintenta, el cliente no recibe dos confirmaciones
    if (client) await sendWithGmail(buildConfirmation(event.data), client, gmail).catch((error) => console.error('solicitud: falló la confirmación', reason(error)));
  },
};
