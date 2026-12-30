import { netlifyFormSubmission } from './netlify';
import type { FormSubmissionAdapter } from './types';

const adapters: Record<string, FormSubmissionAdapter> = {
  netlify: netlifyFormSubmission,
};

export function getFormSubmissionAdapter(): FormSubmissionAdapter {
  const provider = import.meta.env.PUBLIC_FORM_PROVIDER || 'netlify';
  const adapter = adapters[provider];

  if (!adapter) throw new Error(`Unsupported form provider: ${provider}`);
  return adapter;
}
