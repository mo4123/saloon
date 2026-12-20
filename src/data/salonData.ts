export type ServiceCategory =
  | 'Featured'
  | 'Hair Artistry'
  | 'Skin & Glow'
  | 'Color & Treatment'
  | 'Grooming & Bridal';

export interface SalonService {
  id: string;
  category: Exclude<ServiceCategory, 'Featured'>;
  name: string;
  description: string;
  priceLabel: string;
  duration: string;
  featured: boolean;
  image?: string;
  imageAlt?: string;
}

export interface Transformation {
  id: string;
  title: string;
  subtitle: string;
  stylist: string;
  duration: string;
  serviceId: string;
  splitImage: string;
  imageAlt: string;
  steps: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  initials: string;
  rating: number;
  serviceTaken: string;
}

export interface SanctuaryPillar {
  id: string;
  icon: 'verified' | 'spa' | 'architecture';
  title: string;
  description: string;
}

export const SALON_INFO = {
  brand: 'SALON',
  tagline: "Dharmapuri's Premier Sanctuary",
  address: 'Near Four Road, Dharmapuri, Tamil Nadu 636701',
  hours: 'Monday – Sunday: 9:00 AM – 8:30 PM',
  phoneDisplay: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  whatsappNumber: '919876543210',
  email: 'concierge@salondharmapuri.in',
  heroImage: '/src/assets/images/hero_salon_interior_1797775669088.jpg',
  aboutImage: '/src/assets/images/hero_salon_interior_1797775669088.jpg',
};

export const SEASONAL_OFFER = {
  id: 'seasonal-glow-package',
  kicker: 'Limited Time Offer',
  title: 'Seasonal Glow Package',
  description:
    'Enjoy a complimentary organic hair spa with any advanced facial and hair color service booked this week in Dharmapuri.',
  perks: 'Complimentary Organic Hair Spa included',
  defaultServiceName: 'Bespoke Balayage',
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Featured',
  'Hair Artistry',
  'Skin & Glow',
  'Color & Treatment',
  'Grooming & Bridal',
];

export const SALON_SERVICES: SalonService[] = [
  {
    id: 'precision-cut',
    category: 'Hair Artistry',
    name: 'Precision Cut & Style',
    description:
      'Bespoke cuts crafted to frame your features, accompanied by professional blow-dry and architectural styling.',
    priceLabel: '₹1,500 onwards',
    duration: '60 min',
    featured: true,
    image: '/src/assets/images/service_precision_cut_1797775668733.jpg',
    imageAlt:
      'Master hair stylist performing a precision haircut with matte black shears in a moody luxury salon',
  },
  {
    id: 'avant-garde-facial',
    category: 'Skin & Glow',
    name: 'Avant-Garde Facial',
    description:
      'Deep cleansing, medical-grade exfoliation, and custom botanical masks designed to restore absolute luminosity.',
    priceLabel: '₹2,800 onwards',
    duration: '75 min',
    featured: true,
    image: '/src/assets/images/service_facial_glow_1797775668581.jpg',
    imageAlt:
      'Aesthetician applying a botanical luminous facial mask under warm golden sanctuary lighting',
  },
  {
    id: 'bespoke-balayage',
    category: 'Color & Treatment',
    name: 'Bespoke Balayage',
    description:
      'Hand-painted multidimensional color highlights custom-mixed to complement your skin tone and personal aesthetic.',
    priceLabel: '₹4,500 onwards',
    duration: '150 min',
    featured: true,
    image: '/src/assets/images/service_bespoke_balayage_1797775669035.jpg',
    imageAlt:
      'Color specialist hand-painting warm honey-blonde balayage highlights inside a dark minimalist salon',
  },
  {
    id: 'executive-grooming',
    category: 'Grooming & Bridal',
    name: 'Executive Grooming',
    description:
      'Sharp tapered fade, hot-towel straight-razor detailing, and organic beard sculpting tailored to your jawline.',
    priceLabel: '₹1,200 onwards',
    duration: '50 min',
    featured: false,
  },
  {
    id: 'bridal-makeover',
    category: 'Grooming & Bridal',
    name: 'Bridal Makeover',
    description:
      'Comprehensive pre-event skin preparation, couture hair artistry, and long-wear editorial makeup with trial consultation.',
    priceLabel: '₹14,000 onwards',
    duration: '210 min',
    featured: false,
  },
  {
    id: 'organic-hair-spa',
    category: 'Color & Treatment',
    name: 'Organic Hair Spa',
    description:
      'Intensive scalp detoxification, steam-infused botanical repair mask, and tension-relieving cranial massage.',
    priceLabel: '₹2,200 onwards',
    duration: '65 min',
    featured: false,
  },
];

export const SANCTUARY_PILLARS: SanctuaryPillar[] = [
  {
    id: 'master-artisans',
    icon: 'verified',
    title: 'Master Artisans',
    description:
      'Internationally trained stylists and aestheticians with years of elite editorial and salon experience.',
  },
  {
    id: 'premium-formulation',
    icon: 'spa',
    title: 'Premium Formulation',
    description:
      'We exclusively utilize organic, cruelty-free, luxury-grade hair and skincare products imported globally.',
  },
  {
    id: 'architectural-ambiance',
    icon: 'architecture',
    title: 'Architectural Ambiance',
    description:
      'Immerse yourself in a serene, high-contrast minimalist space designed for absolute privacy and relaxation.',
  },
];

export const TRANSFORMATIONS: Transformation[] = [
  {
    id: 'balayage-transformation',
    title: 'Platinum Blonde Balayage Transformation',
    subtitle: 'Complete color correction and custom styling by Master Stylist Priya.',
    stylist: 'Priya N.',
    duration: '3.5 hrs',
    serviceId: 'bespoke-balayage',
    splitImage: '/src/assets/images/gallery_balayage_split_1797775669040.jpg',
    imageAlt:
      'Before and after transformation portrait showing natural dark hair transformed into luminous platinum-honey balayage waves',
    steps: ['Tone assessment & bond prep', 'Hand-painted multi-level balayage', 'Gloss finish & signature waves'],
  },
  {
    id: 'executive-grooming-transformation',
    title: 'Executive Grooming & Styling',
    subtitle: 'Precision cut, sharp fade, and organic beard treatment.',
    stylist: 'Arun K.',
    duration: '55 min',
    serviceId: 'executive-grooming',
    splitImage: '/src/assets/images/gallery_grooming_split_1797775669227.jpg',
    imageAlt:
      'Before and after executive grooming portrait showing unstyled hair and beard sculpted into a sharp fade and crisp beard line',
    steps: ['Architectural skin fade', 'Razor-lined beard sculpting', 'Matte styling & conditioning oil'],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'divya-ramesh',
    quote:
      'An absolute game changer for Dharmapuri! The ambiance is pristine, and the hair styling team truly understands avant-garde cuts. I felt like a VIP from start to finish.',
    name: 'Divya Ramesh',
    role: 'Regular Patron',
    initials: 'DR',
    rating: 5,
    serviceTaken: 'Precision Cut & Style',
  },
  {
    id: 'karthik-sundaram',
    quote:
      'The facial treatments are out of this world. My skin has never felt so luminous and rejuvenated. The staff is exceptionally professional and polite.',
    name: 'Karthik Sundaram',
    role: 'Business Executive',
    initials: 'KS',
    rating: 5,
    serviceTaken: 'Avant-Garde Facial',
  },
  {
    id: 'ananya-krishnan',
    quote:
      'Got my bridal makeover done here and received endless compliments. The attention to detail and personalized consultation made all the difference.',
    name: 'Ananya Krishnan',
    role: 'Bride',
    initials: 'AK',
    rating: 5,
    serviceTaken: 'Bridal Makeover',
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
