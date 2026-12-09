# Doch Coiff

Showcase website and online booking for **Doch Coiff**, a men's barber shop in Ksour Essef (Mahdia, Tunisia).

Live: <https://doch-coiff.vercel.app>

## Features

- **Showcase site**: home, services, gallery, contact, directions, legal notice.
- **Online booking**: one-hour slots from 9am to 10pm, today + 2 days, closed on Mondays.
- **Customer accounts**: phone number + PIN code (4 to 6 digits), up to 3 pending requests per customer.
- **Admin area**: accept / decline a request, block a day or an hour, manage customer accounts (new PIN sent via WhatsApp).
- **Notifications**: Web Push for the admin and customers, email to the admin (SMTP, optional), pre-filled WhatsApp links.
- Requests are automatically deleted after 3 days.

## Stack

- [Astro](https://astro.build) + Tailwind CSS (static site)
- Express API (`server/app.js`), deployed as a Vercel function (`api/index.js`)
- Storage: Upstash Redis in production, `server/data.json` file locally
- `web-push`, `nodemailer`, `sharp`

## Structure

```
api/          Vercel function entry point
server/       Express API (app.js) and local server (local.js)
src/
  pages/      Site pages
  components/ Astro components
  layouts/    Page layouts
  data/       Centralized site content (site.ts)
  styles/     Global styles
public/       Static files
scripts/      Open Graph image generation
docs/         Specifications, poster
logo/         Logos
```

## Run locally

```bash
npm install
npm run dev        # Astro site
npm run dev:api    # booking API (port 3000)
```

Other commands: `npm run build` (output in `dist/`), `npm run preview`.

## Environment variables

Copy `.env.example` to `.env` for the site. For the API:

| Variable | Purpose |
| --- | --- |
| `ADMIN_PASSWORD` | Admin area password (**change it**) |
| `SECRET` | Session signing key (otherwise derived from the password) |
| `PUBLIC_URL` | Public URL of the site |
| `TIMEZONE` | Time zone of the slots |
| `DEFAULT_COUNTRY_CODE` | Default phone country code (e.g. `216`) |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | Redis storage (or `KV_REST_API_URL` / `KV_REST_API_TOKEN`) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `ADMIN_EMAIL` | Emails to the admin (optional) |
| `VAPID_PUBLIC_KEY` / `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` | Web Push (generated automatically if missing) |
| `PUBLIC_WEB3FORMS_KEY` | Contact form (Web3Forms) |

Business rules (opening hours, closed days, retention period) are set at the top of `server/app.js`.

## Deployment

Deployed on **Vercel** (Astro framework, `npm run build`, output `dist`). Add an Upstash Redis database and the variables above to the Vercel project.
