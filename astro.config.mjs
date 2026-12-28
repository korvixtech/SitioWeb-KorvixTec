import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/** Netlify define URL con la dirección principal del sitio (netlify.app o el dominio propio). */
const site = process.env.URL ?? 'https://korvixtec.com';

export default defineConfig({
  site,
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [sitemap({ i18n: { defaultLocale: 'es', locales: { es: 'es-PE', en: 'en' } } })],
  server: { port: 4321 },
});
