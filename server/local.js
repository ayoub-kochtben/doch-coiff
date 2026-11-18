// API de réservation en local : npm run dev:api (port 3000).
// « npm run dev » redirige /api vers ce serveur (voir astro.config.mjs).
// Sans variables Upstash, les données sont gardées dans server/data.json.
import fs from 'node:fs';

try {
  for (const l of fs.readFileSync(new URL('../.env', import.meta.url), 'utf8').split('\n')) {
    const m = l.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/);
    if (m && !l.trim().startsWith('#') && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^"(.*)"$/, '$1');
  }
} catch {}

const { default: app } = await import('./app.js');
const PORT = process.env.API_PORT || 3000;
app.listen(PORT, () => {
  console.log(`API réservation : http://localhost:${PORT}   (admin : http://localhost:4321/dochadmin)`);
  if ((process.env.ADMIN_PASSWORD || 'changeme') === 'changeme') console.warn('⚠️  ADMIN_PASSWORD par défaut : changeme');
});
