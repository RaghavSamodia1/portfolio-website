import mdx from '@astrojs/mdx';
import { defineConfig } from 'astro/config';

// Moving to your own domain: set `site` to it, set `base` to '/', and add the domain in Settings > Pages.
export default defineConfig({
  site: 'https://raghavsamodia1.github.io',
  base: '/portfolio-website/',
  trailingSlash: 'always',
  integrations: [mdx()],
  devToolbar: { enabled: false },
});
