# Doch Coiff

Site vitrine et réservation en ligne de **Doch Coiff**, salon de coiffure pour hommes à Ksour Essef (Mahdia, Tunisie).

En ligne : <https://doch-coiff.vercel.app>

## Fonctionnalités

- **Site vitrine** : accueil, services, galerie, contact, itinéraire, mentions légales.
- **Réservation en ligne** : créneaux d'une heure de 9h à 22h, sur aujourd'hui + 2 jours, fermé le lundi.
- **Comptes clients** : numéro de téléphone + code PIN (4 à 6 chiffres), 3 demandes en cours maximum par client.
- **Espace admin** : accepter / refuser une demande, bloquer un jour ou une heure, gérer les comptes clients (nouveau PIN envoyé par WhatsApp).
- **Notifications** : Web Push pour l'admin et les clients, e-mail à l'admin (SMTP, optionnel), liens WhatsApp préremplis.
- Les demandes sont supprimées automatiquement après 3 jours.

## Stack

- [Astro](https://astro.build) + Tailwind CSS (site statique)
- API Express (`server/app.js`), déployée comme fonction Vercel (`api/index.js`)
- Stockage : Upstash Redis en production, fichier `server/data.json` en local
- `web-push`, `nodemailer`, `sharp`

## Structure

```
api/          Point d'entrée de la fonction Vercel
server/       API Express (app.js) et serveur local (local.js)
src/
  pages/      Pages du site
  components/ Composants Astro
  layouts/    Gabarits de page
  data/       Contenu centralisé du site (site.ts)
  styles/     Styles globaux
public/       Fichiers statiques
scripts/      Génération de l'image Open Graph
docs/         Cahier des charges, affiche
logo/         Logos
```

## Démarrage en local

```bash
npm install
npm run dev        # site Astro
npm run dev:api    # API de réservation (port 3000)
```

Autres commandes : `npm run build` (sortie dans `dist/`), `npm run preview`.

## Variables d'environnement

Copier `.env.example` en `.env` pour le site. Pour l'API :

| Variable | Rôle |
| --- | --- |
| `ADMIN_PASSWORD` | Mot de passe de l'espace admin (**à changer**) |
| `SECRET` | Clé de signature des sessions (sinon dérivée du mot de passe) |
| `PUBLIC_URL` | URL publique du site |
| `TIMEZONE` | Fuseau horaire des créneaux |
| `DEFAULT_COUNTRY_CODE` | Indicatif par défaut des numéros (ex. `216`) |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | Stockage Redis (ou `KV_REST_API_URL` / `KV_REST_API_TOKEN`) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `ADMIN_EMAIL` | E-mails à l'admin (optionnel) |
| `VAPID_PUBLIC_KEY` / `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` | Web Push (générées automatiquement si absentes) |
| `PUBLIC_WEB3FORMS_KEY` | Formulaire de contact (Web3Forms) |

Les règles métier (horaires, jours fermés, durée de conservation) se modifient en haut de `server/app.js`.

## Déploiement

Déployé sur **Vercel** (framework Astro, `npm run build`, sortie `dist`). Ajouter une base Upstash Redis et les variables ci-dessus dans le projet Vercel.
