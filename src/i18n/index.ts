import type { Localized } from '@/data/types';

export type Lang = 'es' | 'en';

/** Rutas estáticas: español en la raíz, inglés en /en/. */
export const langPaths = () => [
  { params: { lang: undefined }, props: { lang: 'es' as Lang } },
  { params: { lang: 'en' }, props: { lang: 'en' as Lang } },
];

/** Acepta textos sueltos `t('Hola', 'Hi')` u objetos `t({ es, en })`. */
export function useTranslations(lang: Lang) {
  function t(text: Localized): string;
  function t(es: string, en: string): string;
  function t(a: Localized | string, b?: string): string {
    if (typeof a === 'string') return lang === 'en' ? (b ?? a) : a;
    return a[lang];
  }
  return t;
}

/** Convierte "/servicios" en "/en/servicios/" según el idioma, conservando ?query y #hash. */
export function localizePath(path: string, lang: Lang): string {
  const [, pathname = '/', suffix = ''] = path.match(/^([^?#]*)(.*)$/) ?? [];
  const clean = pathname === '/' ? '/' : `${pathname.replace(/\/$/, '')}/`;
  return `${lang === 'en' ? '/en' : ''}${clean}${suffix}`;
}

/** Quita el prefijo de idioma de una ruta. */
export const stripLang = (pathname: string) => pathname.replace(/^\/en(?=\/|$)/, '') || '/';
