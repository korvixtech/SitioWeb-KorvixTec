export interface FormMarkup {
  action: string;
  attributes: Record<string, string>;
  hiddenFields: Array<{ name: string; value: string; attributes?: Record<string, string> }>;
  honeypotFieldName?: string;
  /** Casilla «No soy un robot»: atributos del contenedor y campo donde queda la respuesta. */
  challenge?: { attributes: Record<string, string>; responseField: string };
}

export interface FormSubmissionAdapter {
  getMarkup(name: string): FormMarkup;
  submit(form: HTMLFormElement): Promise<void>;
  /** Pide una respuesta nueva: cada una sirve para un solo envío. */
  resetChallenge?(): void;
}
