// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

const siteUrl = 'https://graphmakeronline.com';
const locales = [
  'en',
  'es',
  'pt',
  'fr',
  'tr',
  'de',
  'ru',
  'it',
  'pl',
  'ja',
  'zh',
  'ko',
  'vi',
  'ar',
  'id'
];
const localizedToolSlugs = [
  'plotter',
  'bar-graph-maker',
  'bar-chart-maker',
  'pie-chart-maker',
  'circle-graph-maker',
  'line-graph-maker',
  'scatter-plot-maker',
  'histogram-maker',
  'area-chart-maker',
  'print-graph-paper',
  'engineering-graph-paper'
];
const localizedCanonicalPaths = new Set(['/', ...localizedToolSlugs.map((t) => `/${t}/`)]);
const nonDefaultLocaleSet = new Set(locales.filter((l) => l !== 'en'));

// https://astro.build/config
export default defineConfig({
  site: siteUrl,
  trailingSlash: 'always',

  i18n: {
    defaultLocale: 'en',
    locales,
    routing: {
      prefixDefaultLocale: false
    }
  },

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [
    sitemap({
      filter: (page) =>
        !page.endsWith('/guide/') &&
        !page.endsWith('/privacy/') &&
        !page.endsWith('/terms/') &&
        !page.includes('/404') &&
        !page.includes('/500'),
      serialize(item) {
        const pathname = new URL(item.url).pathname;
        const segments = pathname.split('/').filter(Boolean);
        if (segments.length > 0 && nonDefaultLocaleSet.has(segments[0])) {
          segments.shift();
        }
        const canonicalPath = segments.length > 0 ? `/${segments.join('/')}/` : '/';

        if (localizedCanonicalPaths.has(canonicalPath)) {
          item.links = [
            ...locales.map((locale) => ({
              lang: locale,
              url:
                locale === 'en'
                  ? `${siteUrl}${canonicalPath}`
                  : `${siteUrl}/${locale}${canonicalPath}`
            })),
            {
              lang: 'x-default',
              url: `${siteUrl}${canonicalPath}`
            }
          ];
        }
        return item;
      }
    })
  ]
});