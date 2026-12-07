import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// The canonical address of every article. Copies on Dev.to, Hashnode and Medium point here
// (canonical_url), so search engines credit this site as the original.
export default defineConfig({
  site: 'https://hoshinotatsuya.github.io',
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
