import type { PlanId } from '@/data/types';
import { localizePath, useTranslations, type Lang } from '@/i18n';
import type { AssistantLink } from './engine';
import { ask, type ChatMessage } from './transport';

/** Conecta un bloque [data-chat]. En el cotizador aplica la propuesta; en el resto, enlaza a él. */
export function initChat(root: HTMLElement) {
  const lang = root.dataset.lang as Lang;
  const inQuote = root.dataset.mode === 'quote';
  const t = useTranslations(lang);
  const log = root.querySelector<HTMLElement>('[data-log]')!;
  const form = root.querySelector<HTMLFormElement>('[data-chat-form]')!;
  const input = form.querySelector<HTMLInputElement>('input')!;
  const history: ChatMessage[] = [];
  let plan: PlanId | null = null;
  let busy = false;

  const bubble = (text: string, who: 'user' | 'assistant') => {
    const el = document.createElement('p');
    el.className = who === 'user' ? 'msg msg-user' : 'msg';
    el.textContent = text;
    log.append(el);
    log.scrollTop = log.scrollHeight;
    return el;
  };

  const suggestion = (id: PlanId, extras: string[]) => {
    const query = `?plan=${id}${extras.length ? `&extras=${extras.join(',')}` : ''}`;
    let el: HTMLElement;
    if (inQuote) {
      el = document.createElement('button');
      (el as HTMLButtonElement).type = 'button';
      el.textContent = t('Usar esta propuesta', 'Use this proposal');
      el.addEventListener('click', () => document.dispatchEvent(new CustomEvent('quote:apply', { detail: { plan: id, extras } })));
    } else {
      el = document.createElement('a');
      (el as HTMLAnchorElement).href = localizePath(`/cotizador${query}`, lang);
      el.textContent = t('Ver en el cotizador', 'Open in the quote builder');
    }
    el.className = 'msg-action';
    log.append(el);
    log.scrollTop = log.scrollHeight;
  };

  const linkTo = ({ href, label }: AssistantLink) => {
    const el = document.createElement('a');
    el.className = 'msg-action';
    el.href = localizePath(href, lang);
    el.textContent = label;
    log.append(el);
    log.scrollTop = log.scrollHeight;
  };

  async function send(raw: string) {
    const text = raw.trim().slice(0, 400);
    if (!text || busy) return;
    busy = true;
    root.querySelector('[data-hints]')?.remove();
    history.push({ role: 'user', content: text });
    bubble(text, 'user');
    const waiting = bubble(t('Escribiendo…', 'Typing…'), 'assistant');
    const [reply] = await Promise.all([ask(history, lang, plan), new Promise((r) => setTimeout(r, 350))]);
    waiting.remove();
    bubble(reply.reply, 'assistant');
    history.push({ role: 'assistant', content: reply.reply });
    if (reply.plan) { plan = reply.plan; suggestion(reply.plan, reply.extras); }
    else if (reply.link) linkTo(reply.link);
    busy = false;
  }

  form.addEventListener('submit', (e) => { e.preventDefault(); if (busy) return; void send(input.value); input.value = ''; });
  root.querySelectorAll<HTMLButtonElement>('[data-hint]').forEach((b) => b.addEventListener('click', () => { input.focus(); void send(b.textContent!); }));
  return { send, focus: () => input.focus() };
}
