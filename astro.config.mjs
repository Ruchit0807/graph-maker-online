// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://graphmakeronline.com',
  trailingSlash: 'always',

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
        !page.includes('/500')
    })
  ]
});