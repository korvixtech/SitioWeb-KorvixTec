import { extras } from '@/data/extras';
import { formatPrice, plans } from '@/data/plans';
import type { Extra, Plan, PlanId } from '@/data/types';
import { useTranslations, type Lang } from '@/i18n';

/** Cantidad elegida por cada función adicional. */
export type Selection = Record<string, number>;
export interface QuoteLine { extra: Extra; quantity: number; amount: number }
export interface Quote { plan: Plan; lines: QuoteLine[]; extrasTotal: number; total: number | null }

export const getPlan = (id: string | null | undefined) => plans.find((p) => p.id === id);
export const extrasFor = (id: PlanId) => extras.filter((e) => e.plans === 'all' || e.plans.includes(id));

export function computeQuote(planId: PlanId, selection: Selection): Quote {
  const plan = getPlan(planId)!;
  const lines = extrasFor(planId)
    .filter((e) => (selection[e.id] ?? 0) > 0)
    .map((extra) => {
      const quantity = Math.min(Math.max(1, Math.trunc(selection[extra.id])), extra.max ?? 1);
      return { extra, quantity, amount: extra.price * quantity };
    });
  const extrasTotal = lines.reduce((sum, l) => sum + l.amount, 0);
  return { plan, lines, extrasTotal, total: plan.price === null ? null : plan.price + extrasTotal };
}

export function totalLabel(q: Quote, lang: Lang): string {
  const t = useTranslations(lang);
  if (q.total === null) return q.extrasTotal ? `${formatPrice(q.extrasTotal)} + ${t('diseño a cotizar', 'design to be quoted')}` : t('A cotizar', 'To be quoted');
  return `${q.plan.from ? t('Desde ', 'From ') : ''}${formatPrice(q.total)}`;
}

export function quoteText(q: Quote, lang: Lang): string {
  const t = useTranslations(lang);
  const lines = q.lines.map((l) => `- ${t(l.extra.name)}${l.extra.unit ? ` (${l.quantity} × ${t(l.extra.unit)})` : ''}: ${formatPrice(l.amount)}`);
  return [
    `${t('Plan', 'Plan')}: ${t(q.plan.name)}`,
    ...(lines.length ? [t('Adicionales:', 'Extras:'), ...lines] : []),
    `${t('Total referencial', 'Estimated total')}: ${totalLabel(q, lang)}`,
  ].join('\n');
}
