import { contact } from '../../config/contact';
import { button, layout, type EmailContent } from './layout';
import { firstName, readLang, type Submission } from './submission';

/** Confirmación que recibe el cliente. No repite lo que escribió: así nadie usa el formulario para enviar spam a terceros. */
export function buildConfirmation(data: Submission): EmailContent {
  const lang = readLang(data);
  const t = (es: string, en: string) => (lang === 'en' ? en : es);
  const name = firstName(data);
  const subject = t('Recibimos tu solicitud | KorvixTec', 'We received your request | KorvixTec');
  const heading = name ? t(`Gracias, ${name}`, `Thank you, ${name}`) : t('Gracias por escribirnos', 'Thank you for writing');
  const intro = t('Recibimos tu solicitud. Una persona del equipo la revisará y te responderá en menos de 48 horas hábiles.', 'We received your request. Someone from the team will review it and reply within 48 business hours.');
  const more = t('Si quieres adelantar algo, responde este correo o escríbenos por WhatsApp.', 'To add anything, reply to this email or message us on WhatsApp.');
  const footer = t('Recibes este correo porque dejaste tus datos en la web de KorvixTec. Si no fuiste tú, ignóralo.', 'You received this email because your details were left on the KorvixTec webcontact. If it wasn’t you, please ignore it.');

  const content = `<tr><td style="padding:14px 32px 6px;font-size:16px;line-height:1.6"><p style="margin:0 0 14px">${intro}</p><p style="margin:0">${more}</p></td></tr>
<tr><td style="padding:22px 32px 26px">${button(`https://wa.me/${contact.whatsapp}`, t('Escribir por WhatsApp', 'Message us on WhatsApp'), '#e5173e')}</td></tr>`;

  return {
    subject,
    replyTo: contact.email,
    html: layout({ lang, subject, preview: intro, eyebrow: t('Solicitud recibida', 'Request received'), heading, content, footer }),
    text: `${heading}\n\n${intro}\n\n${more}\nWhatsApp: ${contact.phone}\n\n${footer}`,
  };
}
