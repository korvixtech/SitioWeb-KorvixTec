import { faqs } from '@/data/faqs';
import { services } from '@/data/services';
import { solutions } from '@/data/solutions';
import { useTranslations, type Lang } from '@/i18n';
import type { AssistantLink } from './engine';

/** Busca la respuesta más cercana entre preguntas frecuentes, servicios y soluciones. */
interface Doc { title: Set<string>; body: Set<string>; reply: string; link?: AssistantLink }

const STOP = new Set('para como cual cuales donde cuando este esta esto estos estas tiene tienen puedo puede pueden hacer hacen quiero quisiera necesito sobre desde hasta entre pero porque algo todo toda todos todas ustedes tengo seria tambien solo muy with what which that this your have does want need from about would could there they them will into more'.split(' '));
const stem = (word: string) => word.replace(/(es|s)$/, '').slice(0, 7);
const plain = (text: string) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const tokens = (text: string) => new Set((plain(text).match(/[a-z0-9]{3,}/g) ?? []).filter((w) => !STOP.has(w)).map(stem));

const cache = new Map<Lang, Doc[]>();

function documents(lang: Lang): Doc[] {
  const ready = cache.get(lang);
  if (ready) return ready;
  const t = useTranslations(lang);
  const seeService = (slug: string) => ({ href: `/servicios/${slug}`, label: t('Conocer el servicio', 'Explore the service') });
  const docs: Doc[] = [
    ...faqs.map(({ q, a }) => ({ title: tokens(t(q)), body: tokens(t(a)), reply: t(a) })),
    ...services.flatMap((s) => [
      ...s.faq.map(({ q, a }) => ({ title: tokens(`${t(q)} ${t(s.name)}`), body: tokens(t(a)), reply: t(a), link: seeService(s.slug) })),
      {
        title: tokens(t(s.name)),
        body: tokens([s.short, s.value, s.description, ...s.benefits, ...s.problems].map((x) => t(x)).join(' ')),
        reply: `${t(s.name)}: ${t(s.description)}\n\n${s.benefits.slice(0, 3).map((b) => `• ${t(b)}`).join('\n')}`,
        link: seeService(s.slug),
      },
    ]),
    ...solutions.map((s) => ({
      title: tokens(`${t(s.name)} ${t(s.problem)}`),
      body: tokens([s.short, ...s.points].map((x) => t(x)).join(' ')),
      reply: `${t(s.name)}: ${t(s.short)}\n\n${s.points.map((p) => `• ${t(p)}`).join('\n')}`,
      link: { href: `/soluciones#${s.slug}`, label: t('Ver solución', 'See solution') },
    })),
  ];
  cache.set(lang, docs);
  return docs;
}

export function search(question: string, lang: Lang): { reply: string; link?: AssistantLink } | null {
  const docs = documents(lang);
  const words = [...tokens(question)];
  if (!words.length) return null;
  const weight = (word: string) => {
    const found = docs.filter((d) => d.title.has(word) || d.body.has(word)).length;
    return found ? Math.log(1 + docs.length / found) : 0;
  };
  const weights = words.map(weight);
  const score = (doc: Doc) => words.reduce((sum, word, i) => sum + weights[i] * (doc.title.has(word) ? 2 : doc.body.has(word) ? 1 : 0), 0);
  const [best] = docs.map((doc) => ({ doc, points: score(doc) })).sort((a, b) => b.points - a.points);
  // Pide una coincidencia clara: mejor admitir que no se sabe que responder otra cosa
  const matched = words.filter((word) => best.doc.title.has(word) || best.doc.body.has(word)).length;
  return best.points >= 5 && matched / words.length >= 0.5 ? { reply: best.doc.reply, link: best.doc.link } : null;
}
