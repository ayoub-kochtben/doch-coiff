// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// ⚠️ À MODIFIER avant la mise en ligne : URL finale du site (sans slash final).
// Utilisée pour le sitemap, les balises canoniques et Open Graph.
export default defineConfig({
  site: 'https://doch-coiff.example.com',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
