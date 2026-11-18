/**
 * ==========================================================================
 * DOCH COIFF — Fichier central de contenu
 * ==========================================================================
 * TOUT le contenu éditable du site se trouve ici : textes, coordonnées,
 * horaires, services, galerie…
 * Aucun texte n'est codé en dur dans les composants.
 *
 * Les valeurs entre crochets [ ] sont des exemples à remplacer.
 * ==========================================================================
 */

import type { ImageMetadata } from 'astro';

// --- Photos importées (traitées et optimisées par Astro) -------------------
import facade from '../assets/photos/salon/facade.webp';
import interieur from '../assets/photos/salon/interieur-coiffeurs.webp';
import coupeDreadlocks from '../assets/photos/salon/coupe-dreadlocks.webp';

export const images = {
  facade,
  interieur,
  coupeDreadlocks,
} as const;

// ===========================================================================
// 1. IDENTITÉ DU SALON
// ===========================================================================

export const site = {
  /** Code langue (prévoir 'ar' pour un jour ajouter l'arabe) */
  lang: 'fr',
  name: 'Doch Coiff',
  /** Titre affiché sous le hero */
  slogan: "L'art de la coupe, version Ksour Essef",
  owner: 'Ahmed Dochmen',
  /** Description par défaut (meta description de la page d'accueil) */
  description:
    'Doch Coiff, salon de coiffure pour hommes à Ksour Essef (Mahdia). Coupes tendance, dégradés, barbe et soins dans une ambiance détendue. Réservation par téléphone ou WhatsApp.',
  /** URL de base du site (aussi définie dans astro.config.mjs) */
  url: 'https://doch-coiff.vercel.app',
  /** Fourchette de prix affichée dans les données structurées */
  priceRange: '5–15 DT',
} as const;

// ===========================================================================
// 1 bis. TEXTES D'INTERFACE (accessibilité…)
// ===========================================================================

export const ui = {
  skipToContent: 'Aller au contenu',
  openMenu: 'Ouvrir le menu',
  closeMenu: 'Fermer le menu',
  mainNavAria: 'Navigation principale',
} as const;

// ===========================================================================
// 2. COORDONNÉES
// ===========================================================================

export const contact = {
  /** Numéro affiché à l'écran */
  phoneDisplay: '+216 99 948 676',
  /** Numéro international sans "+" ni espaces (liens tel: et wa.me) */
  phoneIntl: '21699948676',
  /** WhatsApp : format international sans "+" */
  whatsapp: '21699948676',
  /** Message pré-rempli du bouton WhatsApp flottant */
  whatsappMessage: 'Bonjour, je souhaite prendre rendez-vous chez Doch Coiff.',
} as const;

export const address = {
  /** Plus Code Google Maps de l'emplacement exact du salon */
  plusCode: 'CXCX+35',
  city: 'Ksour Essaf',
  region: 'Mahdia',
  country: 'Tunisie',
  /** Adresse complète en une ligne (footer, contact, itinéraire) */
  full: 'CXCX+35 Ksour Essaf, Mahdia, Tunisie',
  lat: 35.42019,
  lng: 10.99794,
  /** Carte Google Maps intégrée */
  mapEmbedUrl:
    'https://www.google.com/maps?q=35.42019,10.99794&output=embed',
  /** Adresse cliquable : ouvre Google Maps (l'appli sur mobile) */
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=8FJ7CXCX%2B35',
  /** Bouton "Itinéraire" */
  itineraryUrl:
    'https://www.google.com/maps/dir/?api=1&destination=35.42019,10.99794',
} as const;

export const socials = [
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/ahmed_dochmen/',
    icon: 'instagram',
  },
] as const;

/** Lien wa.me pré-rempli (utilisé partout sur le site) */
export const whatsappUrl = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
  contact.whatsappMessage,
)}`;

/** Lien wa.me pour réserver un service précis */
export function whatsappServiceUrl(serviceName: string, price: string): string {
  const message = `Bonjour, je souhaite réserver : ${serviceName} (${price}) chez Doch Coiff.`;
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

// ===========================================================================
// 3. HORAIRES
// `jsDays` = jours correspondants (0 = dimanche … 6 = samedi), utilisés
// pour mettre en évidence le jour courant.
// ===========================================================================

export type HourEntry = {
  days: string;
  time: string;
  jsDays: number[];
  closed?: boolean;
};

export const hours: HourEntry[] = [
  { days: 'Mardi – Dimanche', time: '09:00 – 22:00', jsDays: [2, 3, 4, 5, 6, 0] },
  { days: 'Lundi', time: 'Fermé', jsDays: [1], closed: true },
];

/** Texte court des horaires pour les données structurées (schema.org) */
export const openingHoursSchema = ['Tu-Su 09:00-22:00'];

// ===========================================================================
// 4. NAVIGATION
// ===========================================================================

export const navLinks = [
  { label: 'Accueil', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Galerie', href: '/galerie' },
  { label: 'Itinéraire', href: '/itineraire' },
  { label: 'Contact', href: '/contact' },
] as const;

export const bookCta = 'Prendre rendez-vous';

// ===========================================================================
// 4 bis. OUVERTURE DANS LE NAVIGATEUR
// Liens ouverts depuis WhatsApp, Instagram, Facebook… : ces applications
// affichent le site dans leur propre navigateur, qui bloque les notifications.
// ===========================================================================

export const inAppBrowser = {
  message:
    'Pour réserver et recevoir les notifications, ouvrez le site dans votre navigateur.',
  openChrome: 'Ouvrir dans Chrome',
  otherBrowser: 'Autre navigateur',
  openSafari: 'Ouvrir dans Safari',
  iosHint:
    'Si rien ne s’ouvre : touchez ⋯ (ou l’icône de partage) puis « Ouvrir dans le navigateur ».',
  close: 'Fermer',
} as const;

// ===========================================================================
// 5. SERVICES
// ⚠️ PRIX EN DT — à confirmer par le salon.
// ===========================================================================

export type Service = {
  name: string;
  price: number;
};

export const currency = 'DT';

export const services: Service[] = [
  // ⚠️ PRIX À CONFIRMER
  { name: 'Cheveux + barbe', price: 15 },
  { name: 'Cheveux', price: 10 },
  { name: 'Barbe', price: 5 },
];

// ===========================================================================
// 5 bis. PAGE CONTACT — calendrier de réservation
// Le calendrier client est affiché directement dans la page Contact.
// Les créneaux et les demandes sont gérés par l'application « rdv »
// hébergée sur Vercel (qui ne contient plus que l'espace admin).
// Dans les textes : {label} = jour, {hour} = heure.
// ===========================================================================

export const booking = {
  /** Adresse de l'API de réservation : vide = même site (/api). En local, « npm run dev » la redirige vers « npm run dev:api ». */
  apiUrl: '',
  title: 'Choisissez un créneau',
  intro:
    "Créneaux libres aujourd'hui et les 2 prochains jours. Votre demande sera confirmée ou refusée rapidement.",
  loading: 'Chargement des créneaux…',
  loadError:
    'Impossible de charger les créneaux. Réessayez dans un instant ou contactez-nous par téléphone ou WhatsApp.',
  closedDay: 'Fermé ce jour-là.',
  blockedDay: 'Indisponible ce jour-là.',
  slotTitles: {
    free: 'Disponible',
    taken: 'Déjà réservé',
    blocked: 'Indisponible',
    past: 'Passé',
  },
  myTitle: 'Mes demandes',
  myEmpty: 'Aucune demande pour le moment.',
  myLoggedOut: 'Connectez-vous pour voir vos demandes.',
  historyNote: 'Votre historique est effacé automatiquement après 3 jours.',
  status: {
    pending: 'En attente',
    accepted: 'Acceptée',
    rejected: 'Refusée',
    cancelled: 'Retirée',
  },
  reasonLabel: 'Motif :',
  adminMsgLabel: 'Message du salon :',
  clientMsgLabel: 'Votre message :',
  withdraw: 'Retirer',
  cancelAppointment: 'Annuler le RDV',
  remove: 'Supprimer',
  removeTitle: 'Supprimer de mon historique',
  clearHistory: "Vider l'historique",
  confirmRemove: 'Supprimer cette demande de votre historique ?',
  confirmClear:
    'Supprimer toutes les demandes terminées (refusées, retirées ou passées) de votre historique ?',
  removed: 'Supprimée de votre historique.',
  cleared: 'Historique vidé.',
  account: {
    intro:
      'Un compte (téléphone + code PIN) pour réserver et retrouver vos demandes sur tous vos appareils.',
    login: 'Se connecter / Créer un compte',
    loggedAs: 'Connecté :',
    logout: 'Se déconnecter',
    title: 'Mon compte',
    phoneLabel: 'Téléphone / WhatsApp *',
    phonePlaceholder: 'ex : 22 123 456',
    pinLabel: 'Code PIN (4 à 6 chiffres) *',
    pinHint: 'Nouveau client : choisissez votre code.',
    forgot: 'Code PIN oublié ?',
    forgotTitle: 'Code PIN oublié',
    forgotIntro:
      'Indiquez le numéro de votre compte : le salon vous enverra un nouveau code PIN par WhatsApp.',
    forgotSubmit: 'Demander un nouveau code',
    forgotSent:
      'Demande envoyée ! Vous recevrez votre nouveau code PIN par WhatsApp dès que possible.',
    nameLabel: 'Nom complet (nouveau client uniquement)',
    submit: 'Se connecter',
    welcome: 'Bienvenue {name} ! Votre compte est créé.',
    hello: 'Bonjour {name} !',
    bookingFor: 'Réservation au nom de {name}',
    expired: 'Session expirée : reconnectez-vous.',
    pinInvalid: 'Le code PIN doit contenir 4 à 6 chiffres.',
  },
  form: {
    when: '{label} à {hour}h',
    noteLabel: 'Message (facultatif)',
    cancel: 'Annuler',
    submit: 'Envoyer la demande',
    error: 'Erreur, réessayez.',
    network: 'Connexion impossible, réessayez.',
    sent: 'Demande envoyée ! Vous serez prévenu(e) de la réponse.',
  },
  cancelForm: {
    titlePending: 'Retirer cette demande ?',
    titleAccepted: 'Annuler ce rendez-vous accepté ?',
    subtitle: '{label} — le créneau sera libéré.',
    messageLabel: 'Message pour le salon (facultatif)',
    messagePlaceholder: 'ex : empêchement, je reprendrai un autre créneau…',
    back: 'Retour',
    confirm: 'Confirmer',
    done: 'Votre demande du {label} à {hour}h a bien été retirée. Le salon est prévenu.',
    notifTitle: 'Demande retirée',
  },
  decision: {
    accepted: 'Votre demande du {label} à {hour}h est ACCEPTÉE ✅',
    rejected: 'Votre demande du {label} à {hour}h est REFUSÉE ❌',
    notifAccepted: 'Rendez-vous accepté ✅',
    notifRejected: 'Rendez-vous refusé ❌',
  },
  notifications: {
    offer: 'Recevez une notification quand votre demande est acceptée ou refusée.',
    enable: 'Activer',
    enabled: 'Notifications activées 🔔',
    denied:
      'Notifications bloquées dans votre navigateur. Autorisez-les dans les réglages du site pour être prévenu(e).',
    iosInstall:
      "Sur iPhone : touchez « Partager » puis « Sur l'écran d'accueil », puis ouvrez le site depuis l'icône pour recevoir les notifications.",
  },
} as const;

export const contactInfo = {
  call: 'Appeler',
  whatsapp: 'WhatsApp',
  itinerary: 'Itinéraire',
  mapTitle: 'Carte : salon Doch Coiff à Ksour Essef',
} as const;

// ===========================================================================
// 6. GALERIE
// Pour ajouter une photo : importez-la en haut de ce fichier puis ajoutez
// une entrée avec sa catégorie.
// ===========================================================================

export type GalleryItem = {
  src: ImageMetadata; // Import Vite (Image)
  alt: string;
  category: 'salon' | 'coupes' | 'barbe'; // ⚠️ ajustez librement
};

export const gallery: GalleryItem[] = [
  {
    src: coupeDreadlocks,
    alt: 'Coupe dégradée avec locks réalisée chez Doch Coiff',
    category: 'coupes',
  },
  {
    src: interieur,
    alt: 'Intérieur du salon Doch Coiff, coiffeur au travail',
    category: 'salon',
  },
  {
    src: facade,
    alt: 'Façade du salon Doch Coiff à Ksour Essef',
    category: 'salon',
  },
];

// ===========================================================================
// 7. SECTION « VISITE DU SALON » (vidéo verticale, sans son)
// ===========================================================================

export const videoTour = {
  src: '/video/visite-salon.mp4',
  poster: '/video/visite-salon-poster.jpg',
  title: 'Visite du salon',
  text: "Quelques secondes suffisent pour comprendre l'esprit Doch Coiff : un espace soigné, des fauteuils confortables et une équipe qui prend son métier au sérieux. Passez nous voir à Ksour Essef, la porte est ouverte.",
} as const;

// ===========================================================================
// 8. TEXTES DE LA PAGE D'ACCUEIL
// ===========================================================================

export const home = {
  heroKicker: 'Salon de coiffure pour hommes · Ksour Essef',
  heroTitle: "Bienvenue chez Doch Coiff",
  heroPrimaryCta: 'Prendre rendez-vous',
  heroSecondaryCta: 'Voir les services',
} as const;

// ===========================================================================
// 9. PAGES SECONDAIRES (titres & descriptions pour le SEO)
// ===========================================================================

export const pages = {
  services: {
    title: 'Services & tarifs',
    description:
      'Les services et tarifs de Doch Coiff à Ksour Essef : cheveux, barbe, ou les deux. Réservez directement par WhatsApp ou via le formulaire.',
  },
  galerie: {
    title: 'Galerie',
    description:
      'Photos du salon Doch Coiff à Ksour Essef : réalisations, intérieur et façade.',
  },
  itineraire: {
    title: 'Itinéraire',
    description:
      'Comment venir chez Doch Coiff : adresse (CXCX+35 Ksour Essaf, Mahdia), carte et itinéraire Google Maps.',
    addressLabel: 'Adresse',
    hoursLabel: 'Horaires',
  },
  contact: {
    title: 'Contact',
    description:
      'Réservez votre rendez-vous chez Doch Coiff à Ksour Essef (Mahdia) : calendrier en ligne, téléphone et WhatsApp.',
  },
  mentionsLegales: {
    title: 'Mentions légales',
    description: 'Mentions légales du site Doch Coiff.',
  },
  notFound: {
    title: 'Page introuvable',
    description: 'La page demandée n’existe pas ou a été déplacée.',
    text: 'La page que vous cherchez n’existe pas ou a été déplacée. Revenez à l’accueil pour poursuivre votre visite.',
    cta: "Retour à l'accueil",
  },
} as const;

// ===========================================================================
// 10. MENTIONS LÉGALES — GABARIT À COMPLÉTER
// ⚠️ À REMPLACER par vos informations réelles avant la mise en ligne.
// ===========================================================================

export const legal = {
  lastUpdate: 'Novembre 2025',
  sections: [
    {
      title: 'Éditeur du site',
      // ⚠️ À REMPLACER
      content:
        'Ce site est édité par Ahmed Dochmen, exploitant du salon Doch Coiff, Ksour Essef, Mahdia, Tunisie. Téléphone : +216 99 948 676.',
    },
    {
      title: 'Hébergement',
      content:
        'Le site est hébergé par Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, États-Unis — cloudflare.com.',
    },
    {
      title: 'Propriété intellectuelle',
      content:
        'L’ensemble des contenus de ce site (textes, photos, logo, vidéo) est la propriété exclusive de Doch Coiff, sauf mention contraire. Toute reproduction, même partielle, est interdite sans autorisation écrite préalable.',
    },
    {
      title: 'Données personnelles',
      content:
        'Pour réserver, vous créez un compte avec votre nom, votre numéro de téléphone et un code PIN (enregistré sous forme chiffrée, jamais en clair). Ces informations servent uniquement à gérer vos rendez-vous ; elles sont conservées tant que le compte existe et ne sont ni cédées ni revendues à des tiers. Les demandes de rendez-vous (créneau, message éventuel) sont supprimées automatiquement après 3 jours. Pour supprimer votre compte ou pour toute question, contactez-nous par téléphone ou WhatsApp.',
    },
    {
      title: 'Cookies',
      content:
        'Ce site n’utilise pas de cookies de suivi. Seule la carte Google Maps intégrée est susceptible de déposer des cookies propres à Google lors de son affichage.',
    },
  ],
} as const;
