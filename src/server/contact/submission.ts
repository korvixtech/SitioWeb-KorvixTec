/** Lectura segura de lo que llega del formulario. */
export type Submission = Record<string, unknown>;
export type EmailLang = 'es' | 'en';

export function read(data: Submission, key: string): string {
  const value = data[key];
  const text = Array.isArray(value) ? value.join(', ') : typeof value === 'string' ? value : '';
  return text.trim().slice(0, 4000);
}

/** Texto de una sola línea, apto para asuntos y saludos. */
export const oneLine = (value: string, max = 150) => value.replace(/\s+/g, ' ').trim().slice(0, max);

export function readEmail(data: Submission): string | undefined {
  const email = read(data, 'email');
  return /^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]{2,}$/.test(email) ? email : undefined;
}

export const readLang = (data: Submission): EmailLang => (read(data, 'lang') === 'en' ? 'en' : 'es');

/** Primer nombre para saludar. Solo letras: así nadie usa el campo para colar enlaces en un correo. */
export function firstName(data: Submission): string {
  const word = oneLine(read(data, 'name')).split(' ')[0] ?? '';
  return /^[\p{L}'’-]{2,30}$/u.test(word) ? word : '';
}

/** Número para wa.me: los celulares peruanos de 9 dígitos llevan el prefijo 51. */
export function whatsappNumber(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 9 && digits.startsWith('9') ? `51${digits}` : digits;
}
