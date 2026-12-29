import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://martinherold.com',
  base: '/',
  output: 'static',
  integrations: [sitemap()]
});
