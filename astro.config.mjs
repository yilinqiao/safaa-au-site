import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://yilinqiao.github.io',
  base: '/safaa-au-site',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
