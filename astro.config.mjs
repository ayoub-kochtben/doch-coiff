// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// ⚠️ À MODIFIER avant la mise en ligne : URL finale du site (sans slash final).
// Utilisée pour le sitemap, les balises canoniques et Open Graph.
export default defineConfig({
  site: 'https://doch-coiff.vercel.app',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
    // En local, /api est servi par « npm run dev:api » (server/local.js)
    server: { proxy: { '/api': 'http://localhost:3000' } },
  },
});
