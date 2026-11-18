# Doch Coiff — Site vitrine

Site vitrine statique du salon de coiffure **Doch Coiff** à Ksour Essef (Mahdia, Tunisie).

Construit avec **Astro**, **Tailwind CSS** et **TypeScript**. Aucun backend, aucun service payant.

## Lancer le site en local

```bash
npm install      # une seule fois
npm run dev      # développement : http://localhost:4321
npm run dev:api  # API de réservation en local (port 3000), à lancer à côté de « npm run dev »
```

Build de production et prévisualisation :

```bash
npm run build    # génère le dossier dist/
npm run preview  # prévisualise le build : http://localhost:4321
```

## Modifier le contenu

**Tout le contenu éditable est centralisé dans `src/data/site.ts`** : textes, coordonnées, horaires, services, tarifs, galerie… Aucun texte n'est codé en dur dans les composants.

À remplacer avant la mise en ligne :

- 💰 Tarifs des services (`services` — prix indicatifs à confirmer par le salon)
- 📅 URL Vercel de l'API de réservation (`booking.apiUrl` dans `site.ts`)
- 🌐 URL finale du site (`site` dans `astro.config.mjs` **et** `site.url` dans `site.ts`, ainsi que `public/robots.txt`)

## Ajouter des photos à la galerie

1. Déposez la photo (idéalement `.webp`, format portrait ou carré, ~950 px de large) dans `src/assets/photos/salon/`.
2. Dans `src/data/site.ts`, importez-la en haut du fichier :

   ```ts
   import nouvellePhoto from '../assets/photos/salon/nouvelle-photo.webp';
   ```

3. Ajoutez une entrée au tableau `gallery` :

   ```ts
   { src: nouvellePhoto, alt: 'Description de la photo', category: 'coupes' },
   ```

La grille de la page Galerie se met à jour automatiquement.

## Régénérer l'image Open Graph

Après modification du logo, régénérez `public/og-image.png` :

```bash
node scripts/generate-og.mjs
```

## Déployer (Vercel)

Un seul projet Vercel `doch-coiff` : les pages Astro + l'API de réservation (`api/index.js` → `server/app.js`).

- Déployer : `npx vercel deploy --prod`
- Variables : `ADMIN_PASSWORD`, `TIMEZONE`, `DEFAULT_COUNTRY_CODE`, `PUBLIC_URL` + Upstash Redis (plan gratuit, connecté au projet)
- Admin : `/dochadmin`

## Structure

```
src/
├── assets/          # photos & logo (optimisés par Astro)
├── components/      # Header, Footer, Zigzag, boutons, cartes…
├── data/site.ts     # ← TOUT le contenu éditable
├── layouts/Base.astro
└── pages/           # accueil, services, galerie, contact, 404, mentions légales
```

Les règles du projet (design, accessibilité, conventions) sont détaillées dans `AGENTS.md`.
