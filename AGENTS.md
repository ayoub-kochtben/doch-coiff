# AGENTS.md — Doch Coiff

Règles à respecter pour toute modification du site (humains comme agents IA).

## Stack
- **Astro** (dernière version stable) + **Tailwind CSS** (v4, via `@tailwindcss/vite`) + **TypeScript** strict.
- Site **100 % statique** : aucun backend, aucun service payant. Les formulaires passent par Web3Forms (gratuit), la carte par Google Maps embed.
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
- **Tout le contenu éditable est centralisé dans `src/data/site.ts`** : textes, coordonnées, horaires, services, équipe, avis, galerie. **Aucun texte en dur dans les composants.**
- Les valeurs entre crochets ou marquées `⚠️ À REMPLACER` sont des exemples (téléphone, WhatsApp, e-mail, horaires, prix, avis, réseaux sociaux, clé Web3Forms).
- Pour ajouter une photo à la galerie : importer l'image en haut de `site.ts`, ajouter une entrée au tableau `gallery` avec `alt` et `category`.

## Images & accessibilité
- Toujours le composant `<Image />` de `astro:assets` pour les photos ; attribut `alt` obligatoire ; `loading="lazy"` sauf au-dessus de la ligne de flottaison (hero : `loading="eager"`, `fetchpriority="high"`).
- Dimensions explicites (largeur/hauteur) pour éviter le CLS.
- Accessibilité AA : balises sémantiques, focus visibles, contrastes suffisants, `prefers-reduced-motion` respecté (animations désactivées).
- Langue : français (`lang` dans `site.ts`). La structure prévoit l'ajout de l'arabe plus tard (ne pas l'implémenter pour l'instant).

## Pages
`/` · `/services` · `/galerie` · `/equipe` · `/avis` · `/contact` · `/mentions-legales` · `404`

## Commandes
```bash
npm run dev       # serveur de développement
npm run build     # build de production dans dist/
npm run preview   # prévisualisation du build
```

## Déploiement
Statique (dossier `dist/`), prévu pour Cloudflare Pages. Le `site` à modifier se trouve dans `astro.config.mjs`. La clé Web3Forms se définit via la variable d'environnement `PUBLIC_WEB3FORMS_KEY` (voir `.env.example`).

## À ne pas committer
`node_modules/`, `dist/`, `.astro/`, `.env`, `_non-utilisees/` (photos personnelles non utilisées).
