import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://fixplanet.org',
  integrations: [
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        if (/\/book\/?$/.test(path)) return false;
        if (path.includes('/geoengineering')) return false;
        if (path.includes('/terraforming/desert-greening')) return false;
        if (/\/404\/?$/.test(path)) return false;
        return true;
      },
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en-GB',
          ru: 'ru-RU',
          pl: 'pl-PL',
          lv: 'lv-LV',
        },
      },
    }),
  ],
  redirects: {
    '/book': '/',
    '/ru/book': '/ru/',
    '/pl/book': '/pl/',
    '/lv/book': '/lv/',
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ru', 'pl', 'lv'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
});
