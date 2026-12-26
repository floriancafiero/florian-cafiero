import { defineConfig } from 'astro/config';
// GitHub Pages project site. A custom domain can set SITE_BASE=/ and SITE_URL.
export default defineConfig({
  site: process.env.SITE_URL || 'https://floriancafiero.github.io',
  base: process.env.SITE_BASE || '/florian-cafiero',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
