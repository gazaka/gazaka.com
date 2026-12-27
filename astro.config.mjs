import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://gazaka.com',
  trailingSlash: 'never',
  integrations: [sitemap()],
  markdown: {
    // Colours live in src/pages/blog/[...slug].astro so code matches the site palette.
    shikiConfig: { theme: 'css-variables' },
  },
  build: {
    inlineStylesheets: 'auto',
  },
  // Keep scripts as files: the CSP does not allow inline ones.
  vite: { build: { assetsInlineLimit: 0 } },
});
