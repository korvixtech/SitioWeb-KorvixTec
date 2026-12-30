import type { FormSubmissionAdapter } from './types';

export const netlifyFormSubmission: FormSubmissionAdapter = {
  getMarkup(name) {
    return {
      action: '/',
      attributes: {
        'data-netlify': 'true',
        'netlify-honeypot': 'bot-field',
      },
      hiddenFields: [{ name: 'form-name', value: name }],
      honeypotFieldName: 'bot-field',
    };
  },

  async submit(form) {
    const body = new URLSearchParams([...new FormData(form)] as [string, string][]);
    const response = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    });

    if (!response.ok) throw new Error(`form submission failed: ${response.status}`);
  },
};
