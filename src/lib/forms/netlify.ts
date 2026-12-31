import type { FormSubmissionAdapter } from './types';

export const netlifyFormSubmission: FormSubmissionAdapter = {
  getMarkup(name) {
    return {
      action: '/',
      attributes: {
        'data-netlify': 'true',
        'netlify-honeypot': 'bot-field',
        'data-netlify-recaptcha': 'true',
      },
      hiddenFields: [
        { name: 'form-name', value: name },
        // Asunto del aviso por correo de Netlify
        { name: 'subject', value: 'Nueva solicitud desde la web', attributes: { 'data-remove-prefix': '' } },
      ],
      honeypotFieldName: 'bot-field',
      challenge: { attributes: { 'data-netlify-recaptcha': 'true' }, responseField: 'g-recaptcha-response' },
    };
  },

  async submit(form) {
    const data = new FormData(form);
    const body = new URLSearchParams();
    // Una casilla repetida (servicios) viaja como una sola lista
    for (const key of new Set(data.keys())) body.set(key, data.getAll(key).join(', '));
    const name = String(data.get('name') ?? '').trim();
    if (name) body.set('subject', `${data.get('subject')}: ${name}`);
    const response = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    });

    if (!response.ok) throw new Error(`form submission failed: ${response.status}`);
  },

  resetChallenge() {
    (window as Window & { grecaptcha?: { reset?(): void } }).grecaptcha?.reset?.();
  },
};
