/** Cotizador por pasos. El cálculo vive en `lib/quote.ts`; aquí solo se conecta con la interfaz. */
import { whatsappUrl } from '@/config/site';
import { formatPrice } from '@/data/plans';
import type { PlanId } from '@/data/types';
import { useTranslations, type Lang } from '@/i18n';
import { computeQuote, extrasFor, getPlan, quoteText, totalLabel, type Selection } from '@/lib/quote';

const root = document.querySelector<HTMLElement>('[data-quote]');
if (root) init(root);

function init(root: HTMLElement) {
  const LAST = 3;
  const lang = root.dataset.lang as Lang;
  const t = useTranslations(lang);
  const one = <T extends HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const many = <T extends HTMLElement>(selector: string) => [...root.querySelectorAll<T>(selector)];
  const cards = many<HTMLElement>('.prod');
  const items = many<HTMLElement>('[data-extra]');
  const form = one<HTMLFormElement>('form');
  const summary = one('[data-summary]');
  const mobileTotal = document.querySelector<HTMLElement>('[data-total-mobile]')!;
  const emptyLines = one('[data-lines]').innerHTML;

  let plan: PlanId | null = null;
  let step = 1;
  let selection: Selection = {};

  function render() {
    cards.forEach((card) => {
      const input = card.querySelector('input')!;
      input.checked = input.value === plan;
      card.classList.toggle('on', input.checked);
    });
    many('[data-includes]').forEach((el) => { el.hidden = el.dataset.includes !== plan; });
    const available = plan ? extrasFor(plan).map((e) => e.id) : [];
    items.forEach((item) => {
      const id = item.dataset.extra!;
      const quantity = selection[id] ?? 0;
      item.hidden = !available.includes(id);
      item.classList.toggle('on', quantity > 0);
      item.querySelector('input')!.checked = quantity > 0;
      const stepper = item.querySelector<HTMLElement>('.qty');
      if (!stepper) return;
      stepper.hidden = quantity === 0;
      stepper.querySelector('output')!.textContent = String(quantity || 1);
      stepper.querySelector<HTMLButtonElement>('[data-add="-1"]')!.disabled = quantity <= 1;
      stepper.querySelector<HTMLButtonElement>('[data-add="1"]')!.disabled = quantity >= Number(item.dataset.max);
    });
    many('[data-group]').forEach((g) => { g.hidden = !g.querySelector('[data-extra]:not([hidden])'); });
    renderSummary();
    renderSteps();
  }

  function renderSummary() {
    const lines = one('[data-lines]');
    const total = one('[data-total]');
    const whatsapp = one<HTMLAnchorElement>('[data-whatsapp]');
    whatsapp.hidden = !plan;
    if (!plan) {
      lines.innerHTML = emptyLines;
      total.textContent = mobileTotal.textContent = formatPrice(0);
      total.classList.remove('txt');
      return;
    }
    const quote = computeQuote(plan, selection);
    const row = (name: string, detail: string, amount: string) => {
      const li = document.createElement('li');
      const label = document.createElement('span');
      const price = document.createElement('b');
      label.textContent = name;
      if (detail) label.append(Object.assign(document.createElement('small'), { textContent: detail }));
      price.textContent = amount;
      li.append(label, price);
      return li;
    };
    lines.replaceChildren(
      row(t(quote.plan.name), quote.plan.from ? t('Precio desde', 'Starting price') : '', quote.plan.price === null ? t('A cotizar', 'To be quoted') : formatPrice(quote.plan.price)),
      ...quote.lines.map((l) => row(t(l.extra.name), l.extra.unit ? `${l.quantity} × ${formatPrice(l.extra.price)} / ${t(l.extra.unit)}` : '', formatPrice(l.amount))),
    );
    total.textContent = mobileTotal.textContent = totalLabel(quote, lang);
    total.classList.toggle('txt', quote.total === null || Boolean(quote.plan.from));
    const text = quoteText(quote, lang);
    one<HTMLInputElement>('[data-quote-field]').value = text;
    whatsapp.href = whatsappUrl(`${t('Hola, quiero cotizar este proyecto:', 'Hi, I would like a quote for this project:')}\n\n${text}`);
  }

  function renderSteps() {
    many('[data-step]').forEach((el) => { el.hidden = Number(el.dataset.step) !== step; });
    many<HTMLButtonElement>('[data-go]').forEach((button) => {
      const n = Number(button.dataset.go);
      const number = button.querySelector<HTMLElement>('b')!;
      button.disabled = n > 1 && !plan;
      button.parentElement!.className = n === step ? 'on' : n < step ? 'done' : '';
      number.textContent = n < step ? '' : number.dataset.n!;
      if (n === step) button.setAttribute('aria-current', 'step'); else button.removeAttribute('aria-current');
    });
    one('[data-bar]').style.transform = `scaleX(${(step - 1) / (LAST - 1)})`;
    one('[data-back]').hidden = step === 1;
    one('[data-next]').hidden = step === LAST;
  }

  function go(to: number) {
    if (to > 1 && !plan) { one('[data-error]').classList.add('on'); return; }
    step = Math.min(LAST, Math.max(1, to));
    render();
    const section = one(`[data-step="${step}"]`);
    section.classList.remove('entering');
    void section.offsetWidth;
    section.classList.add('entering');
    root.scrollIntoView({ block: 'start' });
    section.querySelector<HTMLElement>('h2')!.focus({ preventScroll: true });
  }

  function choose(id: PlanId) {
    plan = id;
    const valid = extrasFor(id).map((e) => e.id);
    selection = Object.fromEntries(Object.entries(selection).filter(([key]) => valid.includes(key)));
    one('[data-error]').classList.remove('on');
  }

  function apply(id: string | null, extras: string[]) {
    const found = getPlan(id);
    if (!found) return false;
    choose(found.id);
    const valid = extrasFor(found.id).map((e) => e.id);
    selection = Object.fromEntries(extras.filter((e) => valid.includes(e)).map((e) => [e, 1]));
    summary.classList.remove('sent');
    go(2);
    return true;
  }

  function reset() {
    plan = null;
    selection = {};
    form.reset();
    form.querySelectorAll('.okk, .err').forEach((el) => el.classList.remove('okk', 'err'));
    summary.classList.remove('sent');
    go(1);
  }

  cards.forEach((card) => card.querySelector('input')!.addEventListener('change', (e) => { choose((e.target as HTMLInputElement).value as PlanId); render(); }));
  items.forEach((item) => {
    const id = item.dataset.extra!;
    item.querySelector('input')!.addEventListener('change', (e) => { if ((e.target as HTMLInputElement).checked) selection[id] = 1; else delete selection[id]; render(); });
    item.querySelectorAll<HTMLButtonElement>('[data-add]').forEach((b) => b.addEventListener('click', () => { selection[id] = Math.min(Number(item.dataset.max), Math.max(1, (selection[id] ?? 1) + Number(b.dataset.add))); render(); }));
  });
  many('[data-go]').forEach((b) => b.addEventListener('click', () => go(Number(b.dataset.go))));
  many('[data-reset]').forEach((b) => b.addEventListener('click', reset));
  one('[data-next]').addEventListener('click', () => go(step + 1));
  one('[data-back]').addEventListener('click', () => go(step - 1));
  form.addEventListener('form:sent', () => { summary.classList.add('sent'); one('[data-sent]').focus(); });
  document.addEventListener('quote:apply', (e) => { const { plan: id, extras } = (e as CustomEvent<{ plan: string; extras: string[] }>).detail; apply(id, extras); });

  const params = new URLSearchParams(location.search);
  if (!apply(params.get('plan'), (params.get('extras') ?? '').split(','))) render();
}
