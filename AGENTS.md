# AGENTS.md — Doch Coiff

Règles à respecter pour toute modification du site (humains comme agents IA).

## Stack
- **Astro** (dernière version stable) + **Tailwind CSS** (v4, via `@tailwindcss/vite`) + **TypeScript** strict.
- Pages **statiques** (Astro) + **une seule fonction API** Vercel pour la réservation, aucun service payant :
  - `server/app.js` : API Express (créneaux, comptes clients téléphone + PIN, demandes, admin, notifications push), servie par `api/index.js` sur `/api/*` ; données dans Upstash Redis (plan gratuit, variables `KV_REST_API_*`), ou `server/data.json` en local.
  - Calendrier client sur `/contact` (`src/components/BookingCalendar.astro`), admin sur `/dochadmin` (`public/dochadmin.html`, mot de passe `ADMIN_PASSWORD`), notifications via `public/sw.js` (commun clients + admin).
  - La carte passe par Google Maps embed.
- Polices auto-hébergées via `@fontsource` : Playfair Display 700 (titres), Inter 400/500/600 (texte). `font-display: swap` par défaut.

## Design
- **Desktop-first** : pensé pour 1280–1920 px (conteneur max 1280 px, `max-w-7xl`), avec adaptation propre tablette/mobile.
- Thème sombre élégant, défini dans `src/styles/global.css` (`@theme`) :
  - noir profond `#0E0E0E` (fond principal) — `bg-noir`
  - blanc cassé `#F5F2EC` (texte) — `text-ivoire`
  - or `#D4AF5A` (accent, boutons, filets) — `text-or` / `bg-or`
  - or foncé `#B8902F` (accent sur fond clair) — `text-or-fonce`
  - gris anthracite `#1A1A1A` (cartes) — `bg-anthracite`
- Motif décoratif récurrent : filet zigzag doré (composant `src/components/Zigzag.astro`), entre les sections.
- Style barbershop premium : sobre, beaucoup d'espace, grands titres, détails dorés fins.

## Contenu
- **Tout le contenu éditable est centralisé dans `src/data/site.ts`** : textes, coordonnées, horaires, services, galerie. **Aucun texte en dur dans les composants.**
- Les valeurs marquées `⚠️ À REMPLACER` sont des exemples (prix des services, URL de l'API de réservation `booking.apiUrl`, URL finale du site).
- Pour ajouter une photo à la galerie : importer l'image en haut de `site.ts`, ajouter une entrée au tableau `gallery` avec `alt` et `category`.

## Images & accessibilité
- Toujours le composant `<Image />` de `astro:assets` pour les photos ; attribut `alt` obligatoire ; `loading="lazy"` sauf au-dessus de la ligne de flottaison (hero : `loading="eager"`, `fetchpriority="high"`).
- Dimensions explicites (largeur/hauteur) pour éviter le CLS.
- Accessibilité AA : balises sémantiques, focus visibles, contrastes suffisants, `prefers-reduced-motion` respecté (animations désactivées).
- Langue : français (`lang` dans `site.ts`). La structure prévoit l'ajout de l'arabe plus tard (ne pas l'implémenter pour l'instant).

## Pages
`/` · `/services` · `/galerie` · `/itineraire` · `/contact` · `/mentions-legales` · `404` · admin : `/dochadmin`

## Commandes
```bash
npm run dev       # serveur de développement (le /api est redirigé vers dev:api)
npm run dev:api   # API de réservation en local (port 3000) — admin : http://localhost:4321/dochadmin.html
npm run build     # build de production dans dist/
npm run preview   # prévisualisation du build
```

## Déploiement
Vercel, projet `doch-coiff` (site + API) : `npx vercel deploy --prod`. Le `site` à modifier se trouve dans `astro.config.mjs`. Variables Vercel : `ADMIN_PASSWORD`, `TIMEZONE`, `DEFAULT_COUNTRY_CODE`, `PUBLIC_URL` (page de réservation) + celles d'Upstash Redis (ajoutées automatiquement).

## À ne pas committer
`node_modules/`, `dist/`, `.astro/`, `.env`, `.env.local`, `.vercel/`, `server/data.json`, `server/vapid.json`, `_non-utilisees/` (photos personnelles non utilisées).
