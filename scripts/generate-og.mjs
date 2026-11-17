/**
 * Génère public/og-image.png (1200×630) : logo sur fond noir, filet doré.
 * Utilise sharp (déjà présent avec Astro). Lancer : node scripts/generate-og.mjs
 */
import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const logoSvg = await readFile(join(root, 'src/assets/logo/logo-clair.svg'), 'utf8');

// Logo 735×200 → affiché en 760×207, centré sur 1200×630
const inner = logoSvg.replace(
  /^<svg /,
  '<svg x="220" y="212" width="760" height="207" overflow="visible" ',
);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0E0E0E"/>
  <rect x="24" y="24" width="1152" height="582" fill="none" stroke="#D4AF5A" stroke-opacity="0.5" stroke-width="2"/>
  ${inner}
</svg>`;

await sharp(Buffer.from(svg)).png().toFile(join(root, 'public/og-image.png'));
console.log('✓ public/og-image.png généré (1200×630)');
