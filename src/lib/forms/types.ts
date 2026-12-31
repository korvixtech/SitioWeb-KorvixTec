export interface FormMarkup {
  action: string;
  attributes: Record<string, string>;
  hiddenFields: Array<{ name: string; value: string; attributes?: Record<string, string> }>;
  honeypotFieldName?: string;
}

export interface FormSubmissionAdapter {
  getMarkup(name: string): FormMarkup;
  submit(form: HTMLFormElement): Promise<void>;
}
