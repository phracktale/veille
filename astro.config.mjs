import { defineConfig } from 'astro/config';

// Le site est servi sous https://phracktale.com/veille/ (un dossier par sujet : /veille/ia/, /veille/covid/…)
export default defineConfig({
  site: 'https://phracktale.com',
  base: '/veille',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
