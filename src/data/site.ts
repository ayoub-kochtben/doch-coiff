/**
 * ==========================================================================
 * DOCH COIFF — Fichier central de contenu
 * ==========================================================================
 * TOUT le contenu éditable du site se trouve ici : textes, coordonnées,
 * horaires, services, équipe, avis, galerie…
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
  /** Apparition du footer */
  foundedYear: 2021,
} as const;

// ===========================================================================
// 1 bis. TEXTES D'INTERFACE (accessibilité, footer…)
// ===========================================================================

export const ui = {
  skipToContent: 'Aller au contenu',
  openMenu: 'Ouvrir le menu',
  closeMenu: 'Fermer le menu',
  whatsappAria: 'Discuter sur WhatsApp',
  mainNavAria: 'Navigation principale',
} as const;

export const footer = {
  about: `Salon de coiffure pour hommes au cœur de Ksour Essef. Des coupes précises, une hygiène irréprochable et une ambiance détendue, depuis ${site.foundedYear}.`,
  rights: 'Tous droits réservés.',
} as const;

// ===========================================================================
// 2. COORDONNÉES
// ⚠️ REMPLACER : téléphone, WhatsApp, e-mail et liens sociaux (valeurs d'exemple)
// ===========================================================================

export const contact = {
  /** Numéro affiché à l'écran */
  phoneDisplay: '+216 XX XXX XXX', // ⚠️ À REMPLACER
  /** Numéro international sans "+" ni espaces (liens tel: et wa.me) */
  phoneIntl: '216XXXXXXXX', // ⚠️ À REMPLACER
  /** WhatsApp : format international sans "+" (ex. 21698123456) */
  whatsapp: '216XXXXXXXX', // ⚠️ À REMPLACER
  /** Message pré-rempli du bouton WhatsApp flottant */
  whatsappMessage: 'Bonjour, je souhaite prendre rendez-vous chez Doch Coiff.',
  email: 'contact@dochcoiff.tn', // ⚠️ À REMPLACER
} as const;

export const address = {
  city: 'Ksour Essef',
  region: 'Mahdia',
  country: 'Tunisie',
  /** Adresse complète en une ligne (footer, contact) */
  full: 'Ksour Essef, Mahdia, Tunisie',
  plusCode: 'CXCX+352 Ksour Essef',
  lat: 35.42019,
  lng: 10.99794,
  /** Carte Google Maps intégrée */
  mapEmbedUrl:
    'https://www.google.com/maps?q=35.42019,10.99794&output=embed',
  /** Bouton "Itinéraire" */
  itineraryUrl:
    'https://www.google.com/maps/search/?api=1&query=35.42019,10.99794',
} as const;

export const socials = [
  { name: 'Instagram', url: 'https://instagram.com/dochcoiff', icon: 'instagram' }, // ⚠️ À REMPLACER
  { name: 'Facebook', url: 'https://facebook.com/dochcoiff', icon: 'facebook' }, // ⚠️ À REMPLACER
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
// ⚠️ REMPLACER par les vrais horaires.
// `jsDays` = jours correspondants (0 = dimanche … 6 = samedi), utilisés
// pour mettre en évidence le jour courant sur la page contact.
// ===========================================================================

export type HourEntry = {
  days: string;
  time: string;
  jsDays: number[];
  closed?: boolean;
};

export const hours: HourEntry[] = [
  { days: 'Lundi – Vendredi', time: '09:00 – 20:00', jsDays: [1, 2, 3, 4, 5] }, // ⚠️ À REMPLACER
  { days: 'Samedi', time: '09:00 – 20:00', jsDays: [6] }, // ⚠️ À REMPLACER
  { days: 'Dimanche', time: 'Fermé', jsDays: [0], closed: true }, // ⚠️ À REMPLACER
];

/** Texte court des horaires pour les données structurées (schema.org) */
export const openingHoursSchema = [
  'Mo-Sa 09:00-20:00', // ⚠️ À REMPLACER
];

// ===========================================================================
// 4. NAVIGATION
// ===========================================================================

export const navLinks = [
  { label: 'Accueil', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Galerie', href: '/galerie' },
  { label: 'Équipe', href: '/equipe' },
  { label: 'Avis', href: '/avis' },
  { label: 'Contact', href: '/contact' },
] as const;

export const bookCta = 'Prendre rendez-vous';

// ===========================================================================
// 5. ATOUTS (bandeau de la page d'accueil)
// ===========================================================================

export const features = [
  {
    icon: 'shield',
    title: 'Hygiène irréprochable',
    text: 'Outils désinfectés après chaque client, linge propre à chaque coupe.',
  },
  {
    icon: 'whatsapp',
    title: 'Rendez-vous WhatsApp',
    text: 'Réservez en un message, sans attendre votre tour au salon.',
  },
  {
    icon: 'scissors',
    title: 'Coupes tendance',
    text: 'Dégradés américains, locks, twists : les styles du moment, exécutés avec précision.',
  },
  {
    icon: 'smile',
    title: 'Ambiance détendue',
    text: 'Un espace convivial où l’on prend le temps de bien faire.',
  },
] as const;

// ===========================================================================
// 6. SERVICES
// ⚠️ PRIX EN DT DONNÉS À TITRE INDICATIF — à confirmer par le salon.
// `featured: true` → apparaît dans l'aperçu de la page d'accueil.
// ===========================================================================

export type Service = {
  name: string;
  category: string;
  duration: string;
  price: number;
  description?: string;
  featured?: boolean;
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
    featured: true,
  },
  {
    name: 'Dégradé (fade)',
    category: 'Coupes',
    duration: '35 min',
    price: 18,
    description: 'Dégradé américain précis, contours nets à la lame.',
    featured: true,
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
    featured: true,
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
    featured: true,
  },
];

// ===========================================================================
// 6 bis. PAGE CONTACT — formulaire & informations
// ===========================================================================

export const contactForm = {
  title: 'Demande de rendez-vous',
  lead: 'Remplissez ce formulaire et nous vous confirmons votre créneau par téléphone ou WhatsApp.',
  nameLabel: 'Nom complet *',
  namePlaceholder: 'Votre nom',
  phoneLabel: 'Téléphone *',
  phonePlaceholder: 'Ex. 06 12 34 56 78',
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
  addressTitle: 'Adresse',
  phoneTitle: 'Téléphone',
  hoursTitle: "Horaires d'ouverture",
  today: "Aujourd'hui",
  call: 'Appeler',
  whatsapp: 'WhatsApp',
  itinerary: 'Itinéraire',
  mapTitle: 'Carte : salon Doch Coiff à Ksour Essef',
} as const;

// ===========================================================================
// 7. ÉQUIPE
// (photo : chemin importé ci-dessus, ou `photo: undefined` → initiales)
// ===========================================================================

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  photo?: ImageMetadata;
  /** Initiales affichées en silhouette quand il n'y a pas de photo */
  initials?: string;
};

export const team: TeamMember[] = [
  {
    name: 'Ahmed Dochmen',
    role: 'Propriétaire · Coiffeur-barbier',
    bio: "Passionné par la coupe depuis plus de dix ans, Ahmed met un point d'honneur à écouter chaque client avant de sortir les ciseaux. Spécialiste des dégradés et du travail à la lame.",
    photo: ahmedPlage,
  },
  {
    name: 'Karim B.', // ⚠️ EXEMPLE — à remplacer
    role: 'Coiffeur',
    bio: "Specialiste des coupes texturées et des coiffures afro, Karim suit les tendances de près et les adapte à chaque visage.",
    initials: 'KB',
  },
  {
    name: 'Yassine T.', // ⚠️ EXEMPLE — à remplacer
    role: 'Barbier',
    bio: "Main sûre sur le rasoir : taille de barbe, contours et rasage traditionnel à l'ancienne.",
    initials: 'YT',
  },
];

// ===========================================================================
// 8. AVIS CLIENTS
// ⚠️ À REMPLACER par de vrais avis (Google, Facebook…) — les 6 ci-dessous
// sont des EXEMPLES générés pour la maquette.
// ===========================================================================

export type Review = {
  author: string;
  rating: number; // 1 à 5
  date: string; // affichée telle quelle
  text: string;
};

export const reviews: Review[] = [
  // À REMPLACER par de vrais avis
  {
    author: 'Mohamed A.',
    rating: 5,
    date: 'Mars 2025',
    text: 'Meilleur dégradé de Ksour Essef, sans hésiter. Ahmed prend le temps de bien faire et le résultat est toujours net.',
  },
  {
    author: 'Sami B.',
    rating: 5,
    date: 'Février 2025',
    text: 'Salon propre, accueil top et ambiance détendue. Je réserve chaque semaine par WhatsApp, très pratique.',
  },
  {
    author: 'Karim M.',
    rating: 4,
    date: 'Février 2025',
    text: 'Très bonne coupe et bon conseil. Un peu d’attente le samedi soir, mais ça vaut le coup.',
  },
  {
    author: 'Anis R.',
    rating: 5,
    date: 'Janvier 2025',
    text: 'Première fois que je laisse quelqu’un toucher à ma barbe avec un rasoir. Résultat impeccable, je recommande.',
  },
  {
    author: 'Oussama K.',
    rating: 5,
    date: 'Janvier 2025',
    text: 'J’ai fait poser des twists, travail soigné et prix honnête. L’équipe est vraiment sympathique.',
  },
  {
    author: 'Hedi L.',
    rating: 4,
    date: 'Décembre 2024',
    text: 'Bon salon, coiffeurs compétents. Pensez à réserver le week-end, c’est rapide et sans attente.',
  },
];

/** Note moyenne des avis (1 décimale) */
export function averageRating(list: Review[] = reviews): number {
  if (list.length === 0) return 0;
  return Math.round((list.reduce((sum, r) => sum + r.rating, 0) / list.length) * 10) / 10;
}

/** Services mis en avant (aperçu page d'accueil) */
export const featuredServices = services.filter((s) => s.featured).slice(0, 3);

// ===========================================================================
// 9. GALERIE
// Pour ajouter une photo : importez-la en haut de ce fichier puis ajoutez
// une entrée avec sa catégorie. Le filtre de la page galerie se met à jour
// automatiquement.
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
// 10. SECTION « VISITE DU SALON » (vidéo verticale, sans son)
// ===========================================================================

export const videoTour = {
  src: '/video/visite-salon.mp4',
  poster: '/video/visite-salon-poster.jpg',
  title: 'Visite du salon',
  text: "Quelques secondes suffisent pour comprendre l'esprit Doch Coiff : un espace soigné, des fauteuils confortables et une équipe qui prend son métier au sérieux. Passez nous voir à Ksour Essef, la porte est ouverte.",
} as const;

// ===========================================================================
// 11. TEXTES DE LA PAGE D'ACCUEIL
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
  servicesKicker: 'Nos services',
  servicesTitle: 'Les plus demandés',
  servicesCta: 'Voir tous les services',
  reviewsKicker: 'Ils nous font confiance',
  reviewsTitle: 'Ce que disent nos clients',
  reviewsCta: 'Tous les avis',
  ctaTitle: 'Prêt pour une nouvelle coupe ?',
  ctaText: 'Réservez votre créneau en un message, ou passez directement au salon.',
} as const;

// ===========================================================================
// 12. PAGES SECONDAIRES (titres & descriptions pour le SEO)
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
      'Photos du salon Doch Coiff à Ksour Essef : réalisations, intérieur et façade. Un aperçu du résultat avant de venir.',
  },
  equipe: {
    title: "L'équipe",
    description:
      "Faites connaissance avec l'équipe de Doch Coiff : Ahmed Dochmen et les coiffeurs du salon, leurs spécialités et leur passion du métier.",
  },
  avis: {
    title: 'Avis clients',
    description:
      'Ce que les clients disent de Doch Coiff, salon de coiffure pour hommes à Ksour Essef. Note moyenne et retours sincères.',
  },
  contact: {
    title: 'Contact & accès',
    description:
      'Adresse, téléphone, horaires et itinéraire pour trouver Doch Coiff à Ksour Essef (Mahdia). Formulaire de réservation en ligne.',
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
// 13. MENTIONS LÉGALES — GABARIT À COMPLÉTER
// ⚠️ À REMPLACER par vos informations réelles avant la mise en ligne.
// ===========================================================================

export const legal = {
  lastUpdate: 'Janvier 2025',
  sections: [
    {
      title: 'Éditeur du site',
      // ⚠️ À REMPLACER
      content:
        'Ce site est édité par Ahmed Dochmen, exploitant du salon Doch Coiff, Ksour Essef, Mahdia, Tunisie. Téléphone : +216 XX XXX XXX. E-mail : contact@dochcoiff.tn.',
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
        'Les informations transmises via le formulaire de contact (nom, téléphone, e-mail) servent uniquement à traiter votre demande de rendez-vous. Elles sont transmises à travers le service Web3Forms et ne sont ni cédées ni revendues à des tiers. Pour exercer vos droits, contactez-nous par e-mail.',
    },
    {
      title: 'Cookies',
      content:
        'Ce site n’utilise pas de cookies de suivi. Seule la carte Google Maps intégrée est susceptible de déposer des cookies propres à Google lors de son affichage.',
    },
  ],
} as const;
