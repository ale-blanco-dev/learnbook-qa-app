import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://learnbook-ale.web.app',
  trailingSlash: 'never',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  integrations: [mdx(), sitemap({ filter: (url) => !url.endsWith('/buscar') })],
  markdown: { shikiConfig: { theme: 'github-light-high-contrast' } },
});
