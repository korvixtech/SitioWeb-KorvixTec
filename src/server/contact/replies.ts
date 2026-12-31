import { contact } from '../../config/contact';
import { firstName, read, readEmail, readLang, whatsappNumber, type Submission } from './submission';

/**
 * Respuestas ya redactadas que se abren desde los botones del aviso.
 * Edita aquí el texto; quien responde puede cambiarlo antes de enviar.
 */
export function buildReplies(data: Submission) {
  const en = readLang(data) === 'en';
  const name = firstName(data);
  const topic = read(data, 'services') || (/^(aún no lo sé|not sure yet)$/i.test(read(data, 'service')) ? '' : read(data, 'service'));
  const about = topic && (en ? ` about ${topic}` : ` sobre ${topic}`);
  const hello = en ? `Hi${name && ` ${name}`}` : `Hola${name && ` ${name}`}`;
  const asksTime = !read(data, 'timeline');

  const questions = en
    ? ['What do you want to achieve first with this project?', 'Do you already have a website or system? You can send us the link.', ...(asksTime ? ['When do you need it?'] : [])]
    : ['¿Qué quieres lograr primero con este proyecto?', '¿Ya tienes una web o un sistema? Puedes enviarnos el enlace.', ...(asksTime ? ['¿Para cuándo lo necesitas?'] : [])];
  const list = questions.map((q, i) => `${i + 1}. ${q}`).join('\n');

  const subject = en ? 'Your request to KorvixTec' : 'Tu solicitud a KorvixTec';
  const body = en
    ? `${hello},\n\nThank you for writing to us. We received your request${about}.\n\nTo prepare your proposal with scope, timeline and price, please tell us:\n\n${list}\n\nIf you prefer, we can talk in a free 30-minute meeting. What day works for you?\n\nBest regards,\nThe KorvixTec team\nWhatsApp: ${contact.phone}`
    : `${hello}:\n\nGracias por escribirnos. Recibimos tu solicitud${about}.\n\nPara preparar tu propuesta con alcance, plazos y precio, cuéntanos:\n\n${list}\n\nSi prefieres, lo conversamos en una reunión de 30 minutos sin costo. ¿Qué día te acomoda?\n\nSaludos,\nEquipo KorvixTec\nWhatsApp: ${contact.phone}`;
  const chat = en
    ? `${hello}, this is KorvixTec. We received your request${about}. To prepare your proposal, please tell us:\n\n${list}\n\nWe can also talk in a free 30-minute meeting. What day works for you?`
    : `${hello}, te escribimos de KorvixTec. Recibimos tu solicitud${about}. Para preparar tu propuesta, cuéntanos:\n\n${list}\n\nTambién podemos conversarlo en una reunión de 30 minutos sin costo. ¿Qué día te acomoda?`;

  const email = readEmail(data);
  const phone = whatsappNumber(read(data, 'phone'));
  const q = encodeURIComponent;
  return {
    mailto: email && `mailto:${q(email)}?subject=${q(subject)}&body=${q(body.replace(/\n/g, '\r\n'))}`,
    gmail: email && `https://mail.google.com/mail/?view=cm&fs=1&to=${q(email)}&su=${q(subject)}&body=${q(body)}`,
    whatsapp: phone && `https://wa.me/${phone}?text=${q(chat)}`,
  };
}
