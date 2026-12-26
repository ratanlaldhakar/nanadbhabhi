/**
 * ============================================================
 *  NB – NANAD BHABHI | CENTRALIZED BOUTIQUE DATA FILE
 * ============================================================
 *  Edit ALL products, contact links, hours, reviews, gallery,
 *  reels, and process steps right here in one place.
 *
 *  All images and videos live in src/assets and are imported
 *  here so Vite content-hashes every filename for immutable
 *  Vercel caching.
 *
 *  Any item marked with `[Placeholder]` should be replaced with
 *  your real boutique details before going live.
 * ============================================================
 */

// Logo
import nbMonogramGold from '../assets/logo/nb-monogram-gold.webp';

// Images (WebP)
import sareeTeal from '../assets/images/saree-teal.webp';
import sareeMustard from '../assets/images/saree-mustard.webp';
import sareeMauve from '../assets/images/saree-mauve.webp';
import southLook1 from '../assets/images/south-look-1.webp';
import southLook2 from '../assets/images/south-look-2.webp';
import southLook3 from '../assets/images/south-look-3.webp';
import storyModel from '../assets/images/story-model.webp';
import clientDiary1 from '../assets/images/client-diary-1.webp';
import clientDiary2 from '../assets/images/client-diary-2.webp';
import clientDiary3 from '../assets/images/client-diary-3.webp';
import clientDiary4 from '../assets/images/client-diary-4.webp';

// Video Posters (WebP)
import posterCustomSaree from '../assets/posters/reel-custom-saree.webp';
import posterDreamOutfit from '../assets/posters/reel-dream-outfit.webp';
import posterKarwachauthSaree from '../assets/posters/reel-karwachauth-saree.webp';
import posterLehenga from '../assets/posters/reel-lehenga.webp';
import posterSouthLook from '../assets/posters/reel-south-look.webp';

// Videos (720p H.264 MP4, faststart)
import videoCustomSaree from '../assets/videos/reel-custom-saree.mp4';
import videoDreamOutfit from '../assets/videos/reel-dream-outfit.mp4';
import videoKarwachauthSaree from '../assets/videos/reel-karwachauth-saree.mp4';
import videoLehenga from '../assets/videos/reel-lehenga.mp4';
import videoSouthLook from '../assets/videos/reel-south-look.mp4';

export const STORY_MODEL_IMAGE = storyModel;

export const ABOUT_BOUTIQUE_MOMENTS = [
  {
    src: clientDiary1,
    caption: 'In-Studio Tailoring & Fittings',
  },
  {
    src: clientDiary2,
    caption: 'Our NB Family Moments',
  },
  {
    src: clientDiary3,
    caption: 'Every Handover With Love',
  },
];

export const COLLECTION_HERO_MEDIA = {
  mobileBanner: sareeMustard,
  leftArch: sareeTeal,
  centerArch: sareeMustard,
  rightArch: sareeMauve,
  desktopStoryBand: southLook2,
};

export const MOBILE_CATEGORY_THUMBS = [
  {
    label: 'All',
    slug: 'all',
    image: sareeMustard,
    position: 'object-top',
  },
  {
    label: 'Lehenga',
    slug: 'lehenga',
    image: posterLehenga,
    position: 'object-bottom',
  },
  {
    label: 'Saree',
    slug: 'saree',
    image: sareeTeal,
    position: 'object-top',
  },
  {
    label: 'Bridal',
    slug: 'bridal',
    image: southLook1,
    position: 'object-top',
  },
  {
    label: 'Party Wear',
    slug: 'party-wear',
    image: posterCustomSaree,
    position: 'object-top',
  },
];

export const EDITORIAL_BREAKS = [
  {
    image: southLook2,
    line: 'Timeless drapes crafted to celebrate your moments.',
  },
  {
    image: sareeMauve,
    line: 'Thoughtful tailoring for every festive gathering.',
  },
];

export const POLAROID_MEDIA = {
  diary4: clientDiary4,
  diary1: clientDiary1,
  diary2: clientDiary2,
  diary3: clientDiary3,
  south1: southLook1,
};

export const BOUTIQUE_INFO = {
  name: 'NB – Nanad Bhabhi',
  shortName: 'NB',
  fullTitle: 'Nanad Bhabhi',
  tagline: 'Style That Defines You',
  subTagline: 'Ethnic · Bridal · Party Wear Boutique',
  logo: nbMonogramGold,

  // Contact & Social Links
  phoneDisplay: '+91 63500 61625',
  phoneHref: 'tel:+916350061625',
  whatsappNumber: '916350061625',
  whatsappBaseUrl: 'https://wa.me/916350061625',
  instagramLinks: [
    {
      label: '@nb_nanadbhabhi',
      url: 'https://www.instagram.com/nb_nanadbhabhi/',
      note: 'Primary Account',
    },
    {
      label: '@nb_nanadbhabhi06',
      url: 'https://instagram.com/nb_nanadbhabhi06',
      note: 'Second Account',
    },
  ],

  // Location & Map
  locationShort: 'Bapu Nagar, Bhilwara, Rajasthan',
  address: 'A-1127, Near ESI Hospital, Bapu Nagar, Bhilwara, Rajasthan 311001',
  mapShortUrl: 'https://maps.app.goo.gl/cD5sr96zvWz8kXib7?g_st=ac',
  // Exact Google Maps embed URL for NB – Nanad Bhabhi business listing (standard light street map: !5e0)
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d23003.53463756816!2d74.60746868469867!3d25.3335905943116!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3968c32534083bed%3A0x1f40ade73f9b60c5!2sNanad%20bhabhi!5e0!3m2!1sen!2sin!4v1798287384474!5m2!1sen!2sin',

  // Boutique Hours (Placeholders — update with actual timings)
  hours: [
    { days: 'Monday – Saturday', time: '[Placeholder: e.g., 11:00 AM – 8:00 PM]' },
    { days: 'Sunday', time: '[Placeholder: Open / Closed timings]' },
  ],
};

/**
 * Helper to build a pre-filled WhatsApp enquiry link.
 */
export function buildWhatsAppLink(message) {
  const text =
    message ||
    `Namaste NB – Nanad Bhabhi, I would like to enquire about your collection.`;
  return `${BOUTIQUE_INFO.whatsappBaseUrl}?text=${encodeURIComponent(text)}`;
}

/**
 * Helper to detect placeholder strings so they stay hidden on the live UI
 * while remaining clearly marked here for easy editing.
 */
export function isPlaceholderText(value) {
  if (!value || typeof value !== 'string') return false;
  return /^\[.*placeholder.*\]$/i.test(value.trim()) || value.includes('[Placeholder');
}

export const HERO_MEDIA = {
  // Same featured reel on both desktop & mobile ("Your Dream Outfit, Customized for Every Occasion")
  backgroundImage: southLook2,
  featuredVideo: videoDreamOutfit,
  featuredPoster: posterDreamOutfit,
  mobileHeroVideo: videoDreamOutfit,
  mobileHeroPoster: posterDreamOutfit,
};

export const ABOUT_CONTENT = {
  eyebrow: 'Our Story',
  heading: 'Crafted with Grace, Tailored for You',
  paragraphs: [
    'Welcome to NB – Nanad Bhabhi, an ethnic, bridal, and party wear boutique located in Bapu Nagar, Bhilwara, Rajasthan. We focus on thoughtful customisation and timeless silhouettes designed to celebrate every occasion.',
    '[Placeholder: Share the founding story of Nanad Bhabhi — how it started, your design philosophy, and what makes every custom piece special.]',
  ],
  highlights: [
    {
      label: 'Custom Tailoring',
      value: 'Made to Measure',
    },
    {
      label: 'Curated Wear',
      value: 'Bridal & Festive',
    },
    {
      label: 'Boutique Location',
      value: 'Bapu Nagar, Bhilwara',
    },
  ],
  primaryImage: sareeTeal,
  secondaryImage: sareeMustard,
  // Mobile-only Our Story photo ("South look... Jewelle.heic")
  mobileImage: southLook3,
};

export const COLLECTION_CATEGORIES = [
  'All',
  'Lehenga',
  'Saree',
  'Bridal',
  'Party Wear',
];

/**
 * Full category list & visual tiles for the dedicated /collections page.
 */
export const ALL_COLLECTION_CATEGORIES = [
  { label: 'All', slug: 'all' },
  { label: 'Lehenga', slug: 'lehenga' },
  { label: 'Saree', slug: 'saree' },
  { label: 'Bridal', slug: 'bridal' },
  { label: 'Party Wear', slug: 'party-wear' },
];

export const CATEGORY_TILES = [
  {
    label: 'Lehenga',
    slug: 'lehenga',
    image: posterLehenga,
    imagePosition: 'object-bottom',
  },
  {
    label: 'Saree',
    slug: 'saree',
    image: sareeTeal,
  },
  {
    label: 'Bridal',
    slug: 'bridal',
    image: southLook1,
  },
  {
    label: 'Party Wear',
    slug: 'party-wear',
    image: posterCustomSaree,
  },
];

export function slugifyCategory(label) {
  return String(label || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-');
}

export function getProductBySlug(slug) {
  return PRODUCTS.find((item) => item.id === slug) || null;
}

export function getRelatedProducts(product, limit = 4) {
  if (!product) return PRODUCTS.slice(0, limit);
  const others = PRODUCTS.filter((p) => p.id !== product.id);
  const sameCategory = others.filter(
    (p) =>
      p.category === product.category ||
      p.tags?.some((t) => product.tags?.includes(t))
  );
  const rest = others.filter((p) => !sameCategory.includes(p));
  return [...sameCategory, ...rest].slice(0, limit);
}

export function cleanDescription(text) {
  if (!text) return '';
  return text.replace(/\[Placeholder[^\]]*\]/gi, '').trim();
}

/**
 * Products shown in the Collections section.
 * Real photographs & video posters imported from src/assets are used.
 * Replace placeholder metadata (fabric, work, colours, sizes, descriptions) as needed.
 */
export const PRODUCTS = [
  {
    id: 'teal-bandhani-silk-saree',
    name: 'Teal Bandhani Border Silk Saree',
    category: 'Saree',
    tags: ['Saree', 'Party Wear'],
    image: sareeTeal,
    fabric: '[Placeholder: e.g., Pure Silk / Bandhani]',
    work: '[Placeholder: Woven gold border & embroidered blouse]',
    colours: 'Teal Green & Antique Gold',
    sizes: 'Free Size Saree · Custom Blouse',
    description:
      'Rich teal saree featuring intricate traditional motifs, a broad gold-toned border, and a coordinating embellished blouse. [Placeholder: Update full product details.]',
    isPlaceholderMeta: true,
  },
  {
    id: 'marigold-karwachauth-saree',
    name: 'Marigold Karwa Chauth Special Saree',
    category: 'Saree',
    tags: ['Saree', 'Bridal', 'Party Wear'],
    image: sareeMustard,
    fabric: '[Placeholder: e.g., Banarasi Silk]',
    work: '[Placeholder: Woven zari motifs with maroon velvet blouse]',
    colours: 'Mustard Yellow & Deep Maroon',
    sizes: 'Free Size Saree · Custom Blouse',
    description:
      'Festive marigold yellow saree paired with a rich maroon embroidered velvet blouse, styled for Karwa Chauth and wedding celebrations. [Placeholder: Update full product details.]',
    isPlaceholderMeta: true,
  },
  {
    id: 'mauve-heritage-saree',
    name: 'Mauve Heritage Border Saree',
    category: 'Saree',
    tags: ['Saree', 'Party Wear'],
    image: sareeMauve,
    fabric: '[Placeholder: Update fabric name]',
    work: '[Placeholder: Contrasting woven border & embroidered blouse]',
    colours: 'Mauve Lavender & Powder Blue',
    sizes: 'Free Size Saree · Custom Blouse',
    description:
      'Soft mauve saree accented by a detailed contrast border and paired with an embroidered fitted blouse for effortless festive elegance. [Placeholder: Update full product details.]',
    isPlaceholderMeta: true,
  },
  {
    id: 'ivory-south-look-saree',
    name: 'Ivory Gold South-Inspired Saree',
    category: 'Bridal',
    tags: ['Bridal', 'Saree'],
    image: southLook1,
    secondaryImage: southLook2,
    fabric: '[Placeholder: Update fabric name]',
    work: '[Placeholder: Woven floral motifs & subtle gold zari]',
    colours: 'Soft Ivory & Pale Gold',
    sizes: 'Free Size Saree · Custom Blouse',
    description:
      'A serene ivory-gold South-inspired saree look designed for bridal shoots, traditional ceremonies, and intimate rituals. [Placeholder: Update full product details.]',
    isPlaceholderMeta: true,
  },
  {
    id: 'rose-custom-lehenga',
    name: 'Rose Embroidered Custom Lehenga',
    category: 'Lehenga',
    tags: ['Lehenga', 'Bridal', 'Party Wear'],
    image: posterLehenga,
    imagePosition: 'object-bottom',
    video: videoLehenga,
    fabric: '[Placeholder: Update fabric name]',
    work: '[Placeholder: All-over shimmer & scalloped dupatta border]',
    colours: 'Dusty Rose Mauve',
    sizes: 'Custom Made to Measure',
    description:
      'A customised rose-toned lehenga ensemble with a scalloped embroidered dupatta. Crafted on order to your measurements and preferences. [Placeholder: Update full product details.]',
    isPlaceholderMeta: true,
  },
  {
    id: 'powder-blue-custom-saree',
    name: 'Powder Blue Custom Occasion Saree',
    category: 'Party Wear',
    tags: ['Party Wear', 'Saree'],
    image: posterCustomSaree,
    video: videoCustomSaree,
    fabric: '[Placeholder: Update fabric name]',
    work: '[Placeholder: Sequin border & floral embroidered blouse]',
    colours: 'Powder Blue & Midnight Black',
    sizes: 'Free Size Saree · Custom Blouse',
    description:
      'Shimmering powder blue saree paired with a statement embroidered blouse, customised for receptions, cocktails, and celebrations. [Placeholder: Update full product details.]',
    isPlaceholderMeta: true,
  },
];

/**
 * "How We Make It" process steps.
 * Uses real boutique media where available; swap with behind-the-scenes photos/videos anytime.
 */
export const CRAFT_STEPS = [
  {
    step: '01',
    title: 'Design',
    subtitle: 'Consultation & Sketching',
    description:
      '[Placeholder: Describe how you consult with clients to understand the occasion, silhouette, and colour palette before sketching the design.]',
    image: southLook3,
    isPlaceholderImage: false,
  },
  {
    step: '02',
    title: 'Fabric Selection',
    subtitle: 'Curating Rich Textiles',
    description:
      '[Placeholder: Describe how fabrics, weaves, borders, and matching dupattas are selected for comfort, drape, and elegance.]',
    image: sareeTeal,
    isPlaceholderImage: false,
  },
  {
    step: '03',
    title: 'Stitching',
    subtitle: 'Precision Tailoring',
    description:
      '[Placeholder: Describe your cutting and tailoring process for lehengas, cholis, sarees, and custom ethnic sets.]',
    image: posterDreamOutfit,
    isPlaceholderImage: false,
  },
  {
    step: '04',
    title: 'Embroidery',
    subtitle: 'Handwork & Detailing',
    description:
      '[Placeholder: Describe the zari, thread, sequin, or hand embroidery detailing applied to bring each garment to life.]',
    image: sareeMustard,
    isPlaceholderImage: false,
  },
  {
    step: '05',
    title: 'Fitting',
    subtitle: 'Trials & Adjustments',
    description:
      '[Placeholder: Describe the fitting session and fine adjustments ensuring effortless grace and comfort.]',
    image: sareeMauve,
    isPlaceholderImage: false,
  },
  {
    step: '06',
    title: 'Final Finishing',
    subtitle: 'Pressing & Presentation',
    description:
      '[Placeholder: Describe final quality checks, tassels, edging, steam finishing, and careful packaging for handover.]',
    image: southLook1,
    isPlaceholderImage: false,
  },
];

/**
 * Gallery Masonry Grid items (with lightbox preview).
 */
export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    src: sareeTeal,
    title: 'Teal Silk Saree Look',
    category: 'Saree',
    aspect: 'portrait',
  },
  {
    id: 'gal-2',
    src: southLook2,
    title: 'Ivory South-Inspired Drape',
    category: 'Bridal',
    aspect: 'tall',
  },
  {
    id: 'gal-3',
    src: sareeMustard,
    title: 'Marigold Karwa Chauth Saree',
    category: 'Festive',
    aspect: 'portrait',
  },
  {
    id: 'gal-4',
    src: posterLehenga,
    title: 'Rose Customised Lehenga',
    category: 'Lehenga',
    aspect: 'tall',
  },
  {
    id: 'gal-5',
    src: sareeMauve,
    title: 'Mauve Heritage Border Saree',
    category: 'Saree',
    aspect: 'portrait',
  },
  {
    id: 'gal-6',
    src: southLook1,
    title: 'Traditional Bridal Portrait',
    category: 'Bridal',
    aspect: 'portrait',
  },
  {
    id: 'gal-7',
    src: posterCustomSaree,
    title: 'Powder Blue Custom Saree',
    category: 'Party Wear',
    aspect: 'tall',
  },
  {
    id: 'gal-8',
    src: southLook3,
    title: 'Editorial Triptych Feature',
    category: 'Lookbook',
    aspect: 'portrait',
  },
];

/**
 * Reels Section — plays real 720p H.264 MP4 videos imported from src/assets/videos (muted by default).
 */
export const REELS = [
  {
    id: 'reel-1',
    title: 'Customised Rose Lehenga',
    caption: 'DM or WhatsApp to customise your dream outfit',
    video: videoLehenga,
    poster: posterLehenga,
    instagramUrl: 'https://www.instagram.com/nb_nanadbhabhi/',
    handle: '@nb_nanadbhabhi',
  },
  {
    id: 'reel-2',
    title: 'Every Occasion Deserves a Custom Look',
    caption: 'Powder blue custom saree with embroidered blouse',
    video: videoCustomSaree,
    poster: posterCustomSaree,
    instagramUrl: 'https://www.instagram.com/nb_nanadbhabhi/',
    handle: '@nb_nanadbhabhi',
  },
  {
    id: 'reel-3',
    title: 'Ivory Gold South Look',
    caption: 'Traditional drape & bridal jewellery styling',
    video: videoSouthLook,
    poster: posterSouthLook,
    instagramUrl: 'https://instagram.com/nb_nanadbhabhi06',
    handle: '@nb_nanadbhabhi06',
  },
  {
    id: 'reel-4',
    title: 'Blush Pink Custom Ensemble',
    caption: 'Your dream outfit, customised for every occasion',
    video: videoDreamOutfit,
    poster: posterDreamOutfit,
    instagramUrl: 'https://www.instagram.com/nb_nanadbhabhi/',
    handle: '@nb_nanadbhabhi',
  },
  {
    id: 'reel-5',
    title: 'Karwa Chauth Special Saree',
    caption: 'Marigold yellow silk paired with maroon blouse',
    video: videoKarwachauthSaree,
    poster: posterKarwachauthSaree,
    instagramUrl: 'https://www.instagram.com/nb_nanadbhabhi/',
    handle: '@nb_nanadbhabhi',
  },
];

/**
 * Client Diaries Slider.
 * IMPORTANT: No fake reviews are invented. Replace these clearly marked placeholders
 * with verified client photos, names, and real feedback from Instagram or WhatsApp.
 */
export const CLIENT_DIARIES = [
  {
    id: 'diary-1',
    clientName: '[Client Name Placeholder]',
    occasion: '[Occasion Placeholder — e.g., Wedding / Reception]',
    quote:
      '[Placeholder: Replace this text with a real client testimonial about their custom outfit, fitting, and experience at NB – Nanad Bhabhi.]',
    image: clientDiary1,
    isPlaceholder: true,
  },
  {
    id: 'diary-2',
    clientName: '[Client Name Placeholder]',
    occasion: '[Occasion Placeholder — e.g., Karwa Chauth / Festive]',
    quote:
      '[Placeholder: Add genuine client feedback here. Keep client words authentic and verified before publishing.]',
    image: clientDiary2,
    isPlaceholder: true,
  },
  {
    id: 'diary-3',
    clientName: '[Client Name Placeholder]',
    occasion: '[Occasion Placeholder — e.g., Sangeet / Party Wear]',
    quote:
      '[Placeholder: Replace with another real client diary entry, photo, and city/occasion.]',
    image: clientDiary3,
    isPlaceholder: true,
  },
];

export const NAV_LINKS = [
  { label: 'About', href: '/about', to: '/about', isRoute: true },
  { label: 'Collections', href: '/collections', to: '/collections', isRoute: true },
  { label: 'Gallery', href: '#gallery', to: '/#gallery' },
  { label: 'Reels', href: '#reels', to: '/#reels' },
  { label: 'Diaries', href: '#diaries', to: '/#diaries' },
  { label: 'Visit Us', href: '#visit', to: '/#visit' },
];
