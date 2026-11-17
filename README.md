# Doch Coiff — Site vitrine

Site vitrine statique du salon de coiffure **Doch Coiff** à Ksour Essef (Mahdia, Tunisie).

Construit avec **Astro**, **Tailwind CSS** et **TypeScript**. Aucun backend, aucun service payant.

## Lancer le site en local

```bash
npm install      # une seule fois
npm run dev      # développement : http://localhost:4321
```

Build de production et prévisualisation :

```bash
npm run build    # génère le dossier dist/
npm run preview  # prévisualise le build : http://localhost:4321
```

## Modifier le contenu

**Tout le contenu éditable est centralisé dans `src/data/site.ts`** : textes, coordonnées, horaires, services, tarifs, équipe, avis, galerie… Aucun texte n'est codé en dur dans les composants.

Valeurs d'exemple **à remplacer avant la mise en ligne** :

- ☎️ Téléphone (`contact.phoneDisplay` / `contact.phoneIntl`)
- 💬 Numéro WhatsApp (`contact.whatsapp`)
- 📧 E-mail (`contact.email`)
- 🕐 Horaires (`hours` + `openingHoursSchema`)
- 💰 Tarifs des services (`services`)
- ⭐ Avis clients (`reviews` — les 6 avis actuels sont des exemples)
- 🔗 Liens Instagram / Facebook (`socials`)
- 🔑 Clé Web3Forms (variable d'environnement `PUBLIC_WEB3FORMS_KEY`, voir `.env.example`)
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

La grille et les filtres de la page Galerie se mettent à jour automatiquement (catégories possibles : `salon`, `coupes`, `barbe`).

## Régénérer l'image Open Graph

Après modification du logo, régénérez `public/og-image.png` :

```bash
node scripts/generate-og.mjs
```

## Déployer (Cloudflare Pages)

Le site est 100 % statique. Sur Cloudflare Pages :

- **Framework** : Astro
- **Build command** : `npm run build`
- **Output directory** : `dist`
- **Variable d'environnement** : `PUBLIC_WEB3FORMS_KEY` = votre clé Web3Forms (obtenir une clé gratuite sur [web3forms.com](https://web3forms.com))

## Structure

```
src/
├── assets/          # photos & logo (optimisés par Astro)
├── components/      # Header, Footer, Zigzag, boutons, cartes…
├── data/site.ts     # ← TOUT le contenu éditable
├── layouts/Base.astro
└── pages/           # accueil, services, galerie, équipe, avis, contact, 404, mentions légales
```

Les règles du projet (design, accessibilité, conventions) sont détaillées dans `AGENTS.md`.
