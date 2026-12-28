export interface Localized { es: string; en: string }

export type FamilyId = 'web' | 'sistemas' | 'tarjetas' | 'ia' | 'soporte';
export interface ServiceFamily { id: FamilyId; image: string; name: Localized; short: Localized }

export interface Question { q: Localized; a: Localized }

export interface Service {
  slug: string; family: string; image: string;
  name: Localized; short: Localized; value: Localized; description: Localized;
  benefits: Localized[]; problems: Localized[]; steps: Localized[]; faq: Question[];
}

/** Contenido extra de las soluciones destacadas en Inicio. */
export interface SolutionHighlight { image: string; tag: Localized; fact: Localized; note: Localized; modules: Localized[] }
/** `problem`: cómo lo diría el cliente. */
export interface Solution { slug: string; problem: Localized; image: string; name: Localized; short: Localized; points: Localized[]; highlight?: SolutionHighlight }

export interface CaseStudy {
  slug: string; category: string; service: string; client: string; image: string;
  title: Localized; sector: Localized; problem: Localized; solution: Localized;
  results: { value: string; label: Localized }[];
}

export type PlanId = 'landing' | 'web' | 'tienda' | 'tarjeta' | 'crm' | 'sistema' | 'app';
export interface Plan {
  id: PlanId;
  /** null = se cotiza según alcance */
  price: number | null;
  /** true = precio "desde" */
  from?: boolean;
  name: Localized; summary: Localized; includes: Localized[];
}

export interface Extra {
  id: string; plans: string[] | 'all'; price: number;
  unit?: Localized; max?: number;
  name: Localized; desc: Localized;
}

export interface LegalSection { title: Localized; blocks: { type: string; text: Localized }[] }
