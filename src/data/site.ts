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
import ahmedPlage from '../assets/photos/owner/ahmed-plage.webp';

export const images = {
  facade,
  interieur,
  coupeDreadlocks,
  ahmedPlage,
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
  url: 'https://doch-coiff.example.com',
  /** Fourchette de prix affichée dans les données structurées */
  priceRange: '8–25 DT',
} as const;

// ===========================================================================
// 1 bis. TEXTES D'INTERFACE (accessibilité…)
// ===========================================================================

export const ui = {
  skipToContent: 'Aller au contenu',
  openMenu: 'Ouvrir le menu',
  closeMenu: 'Fermer le menu',
  whatsappAria: 'Discuter sur WhatsApp',
  mainNavAria: 'Navigation principale',
} as const;

// ===========================================================================
// 2. COORDONNÉES
// ===========================================================================

export const contact = {
  /** Numéro affiché à l'écran */
  phoneDisplay: '+216 29 064 895',
  /** Numéro international sans "+" ni espaces (liens tel: et wa.me) */
  phoneIntl: '21629064895',
  /** WhatsApp : format international sans "+" */
  whatsapp: '21629064895',
  /** Message pré-rempli du bouton WhatsApp flottant */
  whatsappMessage: 'Bonjour, je souhaite prendre rendez-vous chez Doch Coiff.',
} as const;

export const address = {
  city: 'Ksour Essef',
  region: 'Mahdia',
  country: 'Tunisie',
  /** Adresse complète en une ligne (footer, contact) */
  full: 'Ksour Essef, Mahdia, Tunisie',
  lat: 35.42019,
  lng: 10.99794,
  /** Carte Google Maps intégrée */
  mapEmbedUrl:
    'https://www.google.com/maps?q=35.42019,10.99794&output=embed',
  /** Adresse cliquable : ouvre Google Maps (l'appli sur mobile) */
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=35.42019,10.99794',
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
  { label: 'Contact', href: '/contact' },
] as const;

export const bookCta = 'Prendre rendez-vous';

// ===========================================================================
// 5. SERVICES
// ⚠️ PRIX EN DT DONNÉS À TITRE INDICATIF — à confirmer par le salon.
// ===========================================================================

export type Service = {
  name: string;
  category: string;
  duration: string;
  price: number;
  description?: string;
};

export const servicesCategories = [
  'Coupes',
  'Barbe',
  'Coiffures',
  'Soins & détails',
  'Packs',
] as const;

export const currency = 'DT';

export const services: Service[] = [
  // ⚠️ PRIX À CONFIRMER
  {
    name: 'Coupe homme',
    category: 'Coupes',
    duration: '30 min',
    price: 15,
    description: 'Coupe classique ou tendance, conseil et finition à la tondeuse.',
  },
  {
    name: 'Dégradé (fade)',
    category: 'Coupes',
    duration: '35 min',
    price: 18,
    description: 'Dégradé américain précis, contours nets à la lame.',
  },
  {
    name: 'Coupe enfant',
    category: 'Coupes',
    duration: '25 min',
    price: 10,
    description: 'Pour les moins de 12 ans, en toute patience.',
  },
  {
    name: 'Barbe',
    category: 'Barbe',
    duration: '20 min',
    price: 10,
    description: 'Taille et contours de la barbe, serviette chaude sur demande.',
  },
  {
    name: 'Locks / twists',
    category: 'Coiffures',
    duration: '60 min',
    price: 25,
    description: 'Pose et entretien de locks et twists, sur devis selon longueur.',
  },
  {
    name: 'Soin du visage',
    category: 'Soins & détails',
    duration: '25 min',
    price: 20,
    description: 'Nettoyage en profondeur et hydratation pour un teint frais.',
  },
  {
    name: 'Mise en forme sourcils',
    category: 'Soins & détails',
    duration: '10 min',
    price: 8,
    description: 'Épilation et structuration des sourcils à la lame.',
  },
  {
    name: 'Coupe + barbe',
    category: 'Packs',
    duration: '50 min',
    price: 25,
    description: 'Le duo complet : coupe sur mesure et barbe soignée.',
  },
];

// ===========================================================================
// 5 bis. PAGE CONTACT — formulaire & informations
// ===========================================================================

export const contactForm = {
  nameLabel: 'Nom complet *',
  namePlaceholder: 'Votre nom',
  phoneLabel: 'Téléphone *',
  phonePlaceholder: 'Votre numéro de téléphone',
  serviceLabel: 'Service souhaité *',
  servicePlaceholder: 'Choisir un service…',
  dateLabel: 'Date souhaitée *',
  messageLabel: 'Message (facultatif)',
  messagePlaceholder: 'Précisions, horaires préférés…',
  submit: 'Envoyer la demande',
  sending: 'Envoi en cours…',
  success: 'Merci ! Votre demande a bien été envoyée. Nous vous répondons au plus vite.',
  error:
    "Une erreur est survenue lors de l'envoi. Réessayez ou contactez-nous directement par téléphone ou WhatsApp.",
  honeypotLabel: 'Laissez ce champ vide', // anti-spam, caché des humains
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
  heroText:
    "Coupes précises, dégradés nets et barbe soignée, dans une ambiance détendue au cœur de Ksour Essef. Sans rendez-vous ou réservé en un message.",
  heroPrimaryCta: 'Réserver sur WhatsApp',
  heroSecondaryCta: 'Voir les services',
  aboutKicker: 'Le salon',
  aboutTitle: "Une affaire de famille, portée par Ahmed",
  aboutText: [
    "Doch Coiff, c'est d'abord l'histoire d'Ahmed Dochmen, amoureux du métier depuis toujours. Après des années passées à perfectionner son geste, il ouvre son propre salon à Ksour Essef avec une idée simple : offrir une coupe soignée, dans un lieu propre et accueillant, à un prix juste.",
    "Ici, pas de chaîne ni de machine à clients : chacun repart avec une coupe qui lui ressemble et l'envie de revenir.",
  ],
  ctaTitle: 'Prêt pour une nouvelle coupe ?',
  ctaText: 'Réservez votre créneau en un message, ou passez directement au salon.',
} as const;

// ===========================================================================
// 9. PAGES SECONDAIRES (titres & descriptions pour le SEO)
// ===========================================================================

export const pages = {
  services: {
    title: 'Services & tarifs',
    description:
      'Découvrez les services et tarifs de Doch Coiff : coupes, dégradés, barbe, locks, soins du visage et packs. Réservez directement par WhatsApp.',
  },
  galerie: {
    title: 'Galerie',
    description:
      'Photos du salon Doch Coiff à Ksour Essef : réalisations, intérieur et façade.',
  },
  contact: {
    title: 'Contact',
    description:
      'Réservez votre rendez-vous chez Doch Coiff à Ksour Essef (Mahdia) : formulaire en ligne, téléphone, WhatsApp et itinéraire.',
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
        'Ce site est édité par Ahmed Dochmen, exploitant du salon Doch Coiff, Ksour Essef, Mahdia, Tunisie. Téléphone : +216 29 064 895.',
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
        'Les informations transmises via le formulaire de contact (nom, téléphone, service, date souhaitée) servent uniquement à traiter votre demande de rendez-vous. Elles sont transmises à travers le service Web3Forms et ne sont ni cédées ni revendues à des tiers. Pour toute question, contactez-nous par téléphone ou WhatsApp.',
    },
    {
      title: 'Cookies',
      content:
        'Ce site n’utilise pas de cookies de suivi. Seule la carte Google Maps intégrée est susceptible de déposer des cookies propres à Google lors de son affichage.',
    },
  ],
} as const;
