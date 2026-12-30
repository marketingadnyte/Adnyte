import { LOGO_MEDIA, MEDIA } from './media';

export const BRAND = {
  name: 'ADNYTE',
  positioning: 'Digital Growth Studio',
  tagline: 'Your brand deserves more than just a post.',
  logoSrc: LOGO_MEDIA.src,
  logoSrcSet: LOGO_MEDIA.srcSet,
  logoFallbackSrc: LOGO_MEDIA.fallbackSrc,
  instagramUrl: 'https://www.instagram.com/theadnyte/',
  instagramHandle: '@theadnyte',
  email: 'marketing.adnyte@gmail.com',
} as const;

export const HERO_MEDIA = {
  src: MEDIA.hero.src,
  srcSet: MEDIA.hero.srcSet,
  fallbackSrc: MEDIA.hero.fallbackSrc,
  blurDataUrl: MEDIA.hero.blurDataUrl,
  width: MEDIA.hero.width,
  height: MEDIA.hero.height,
  alt: 'Minimalist architectural studio corridor with lime-plaster arches and sunlight shadows in monochrome',
} as const;

export type ServiceId = 'CreativeFlow' | 'BrandHub' | 'LeadFlow';

export interface ServicePackage {
  label: string;
  price: string;
}

export interface ServiceItem {
  number: string;
  id: ServiceId;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  packages?: ServicePackage[];
  singlePrice?: string;
  priceNote?: string;
  highlight?: string;
  ctaLabel: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    id: 'CreativeFlow',
    title: 'CreativeFlow',
    subtitle: 'Social Media & Content Design',
    description:
      'Thoughtfully designed content that gives your brand a consistent identity.',
    features: [
      'Social media creatives',
      'Promotional designs',
      'Content planning',
      'Branded visual communication',
      'Campaign creatives',
    ],
    packages: [
      { label: '8 designs / month', price: '₹3,999' },
      { label: '12 designs / month', price: '₹5,999' },
      { label: '20 designs / month', price: '₹9,999' },
    ],
    ctaLabel: 'Explore CreativeFlow',
  },
  {
    number: '02',
    id: 'BrandHub',
    title: 'BrandHub',
    subtitle: 'All-in-One Digital Business Experience',
    description:
      'Your business links, information and digital destinations, together in one place.',
    features: [
      'Customised digital webpage',
      'Instagram and social media links',
      'WhatsApp integration',
      'Business information',
      'Services and important links',
      'Custom QR code',
    ],
    singlePrice: '₹4,999',
    priceNote: 'one-time',
    highlight: 'One scan. Everything your customer needs.',
    ctaLabel: 'Explore BrandHub',
  },
  {
    number: '03',
    id: 'LeadFlow',
    title: 'LeadFlow',
    subtitle: 'Enquiry & Lead Management System',
    description:
      'Make collecting and organising customer enquiries easier.',
    features: [
      'Custom enquiry webpage',
      'Registration forms',
      'Custom QR code',
      'Google Forms integration',
      'Google Sheets lead collection',
      'Organised enquiry records',
    ],
    singlePrice: '₹7,499',
    priceNote: 'one-time',
    highlight: 'From customer scan to organised enquiry.',
    ctaLabel: 'Explore LeadFlow',
  },
];

export type WorkCategory =
  | 'All'
  | 'Hospitality'
  | 'Real Estate'
  | 'Education'
  | 'Identity'
  | 'Campaign';

export interface WorkCreation {
  id: string;
  title: string;
  category: Exclude<WorkCategory, 'All'>;
  format: string;
  description: string;
  src: string;
  srcSet: string;
  fallbackSrc: string;
  blurDataUrl: string;
  width: number;
  height: number;
  lightboxSrc: string;
  alt: string;
  aspectClass: string;
  spanClass: string;
}

export const WORK_CATEGORIES: WorkCategory[] = [
  'All',
  'Hospitality',
  'Real Estate',
  'Education',
  'Identity',
  'Campaign',
];

export const SELECTED_CREATIONS: WorkCreation[] = [
  {
    id: 'restaurant-editorial',
    title: 'Fine Dining Table Editorial',
    category: 'Hospitality',
    format: 'Restaurant Creative Concept',
    description:
      'Monochrome hospitality visual direction pairing calm typographic negative space with tactile dining imagery.',
    src: MEDIA.restaurant.src,
    srcSet: MEDIA.restaurant.srcSet,
    fallbackSrc: MEDIA.restaurant.fallbackSrc,
    blurDataUrl: MEDIA.restaurant.blurDataUrl,
    width: MEDIA.restaurant.width,
    height: MEDIA.restaurant.height,
    lightboxSrc: '/images/restaurant-1200.webp',
    alt: 'Minimalist fine dining table setting with ceramic plate and linen in monochrome light',
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-7',
  },
  {
    id: 'real-estate-villa',
    title: 'Architectural Residence Campaign',
    category: 'Real Estate',
    format: 'Property Promotional Design',
    description:
      'High-contrast architectural framing crafted for luxury property launches, brochures, and carousel showcases.',
    src: MEDIA.realestate.src,
    srcSet: MEDIA.realestate.srcSet,
    fallbackSrc: MEDIA.realestate.fallbackSrc,
    blurDataUrl: MEDIA.realestate.blurDataUrl,
    width: MEDIA.realestate.width,
    height: MEDIA.realestate.height,
    lightboxSrc: '/images/realestate-1200.webp',
    alt: 'Cantilevered concrete modern residence beside reflecting pool in black and white',
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'education-monograph',
    title: 'Editorial Knowledge Series',
    category: 'Education',
    format: 'Educational Marketing Creative',
    description:
      'Calm, authoritative visual storytelling designed for institutes, academies, and thought-leadership feeds.',
    src: MEDIA.education.src,
    srcSet: MEDIA.education.srcSet,
    fallbackSrc: MEDIA.education.fallbackSrc,
    blurDataUrl: MEDIA.education.blurDataUrl,
    width: MEDIA.education.width,
    height: MEDIA.education.height,
    lightboxSrc: '/images/education-1200.webp',
    alt: 'Open linen-bound monograph book with fountain pen and stone paperweight in natural light',
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'brand-stationery',
    title: 'Tactile Identity System',
    category: 'Identity',
    format: 'Brand Identity Concept',
    description:
      'Blind-debossed stationery and monochrome visual language establishing unmistakable offline and digital coherence.',
    src: MEDIA.identity.src,
    srcSet: MEDIA.identity.srcSet,
    fallbackSrc: MEDIA.identity.fallbackSrc,
    blurDataUrl: MEDIA.identity.blurDataUrl,
    width: MEDIA.identity.width,
    height: MEDIA.identity.height,
    lightboxSrc: '/images/identity-1200.webp',
    alt: 'Minimalist cotton paper cards, matte black envelope and packaging box on limestone',
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'social-campaign-prints',
    title: 'Visual Campaign Study',
    category: 'Campaign',
    format: 'Social Media Campaign Direction',
    description:
      'Cohesive gallery-inspired print and digital assets engineered to keep a brand immediately recognisable across feeds.',
    src: MEDIA.campaign.src,
    srcSet: MEDIA.campaign.srcSet,
    fallbackSrc: MEDIA.campaign.fallbackSrc,
    blurDataUrl: MEDIA.campaign.blurDataUrl,
    width: MEDIA.campaign.width,
    height: MEDIA.campaign.height,
    lightboxSrc: '/images/campaign-1200.webp',
    alt: 'Three framed abstract monochrome prints leaning against a lime-plaster wall beside a ceramic vessel',
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-4',
  },
];

export const PILLARS = [
  {
    number: '01',
    title: 'Strategy',
    description: 'Understanding your business before creating solutions.',
  },
  {
    number: '02',
    title: 'Creativity',
    description: 'Building professional and recognisable digital experiences.',
  },
  {
    number: '03',
    title: 'Simplicity',
    description: 'Making digital interactions easier for customers.',
  },
] as const;

export const SERVICE_OPTIONS = [
  'CreativeFlow',
  'BrandHub',
  'LeadFlow',
  'Multiple services',
  'Not sure yet',
] as const;

export interface ExperimentChannelCard {
  number: string;
  label: string;
  platform: 'youtube' | 'instagram';
  handle: string;
  url: string;
  primaryValue: number;
  primaryDecimals?: number;
  primarySuffix: string;
  primaryLabel: string;
  secondaryStats: { value: number; label: string }[];
}

export const EXPERIMENT_CHANNELS: ExperimentChannelCard[] = [
  {
    number: '01',
    label: 'ADNYTE YouTube',
    platform: 'youtube',
    handle: '@Adnyte',
    url: 'https://www.youtube.com/@Adnyte',
    primaryValue: 231,
    primarySuffix: 'K+',
    primaryLabel: 'total views',
    secondaryStats: [
      { value: 146, label: 'subscribers' },
      { value: 127, label: 'videos' },
    ],
  },
  {
    number: '02',
    label: 'ADNYTE Gaming',
    platform: 'youtube',
    handle: '@AdnyteGaming',
    url: 'https://www.youtube.com/@AdnyteGaming',
    primaryValue: 53,
    primarySuffix: 'K+',
    primaryLabel: 'total views',
    secondaryStats: [
      { value: 44, label: 'subscribers' },
      { value: 27, label: 'videos' },
    ],
  },
];

export const EXPERIMENT_INSTAGRAM = {
  number: '03',
  label: 'ADNYTE Instagram',
  handle: '@justt.adnyte',
  url: 'https://www.instagram.com/justt.adnyte/',
  primaryHeadline: 'Below 15',
  primaryLabel: 'followers',
  secondaryNote: 'Thousands of reel views',
} as const;

export const EXPERIMENT_INSIGHT = {
  number: '04',
  label: 'Our Insight',
  headline: 'Content over followers.',
  description:
    'Understanding organic reach, creative experimentation and audience behaviour.',
} as const;
