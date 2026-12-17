import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.eyup.es',
  build: { format: 'file', inlineStylesheets: 'always' },
  compressHTML: true,
});
