
import { Product, SiteSettings } from '../types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    title: 'Neon Pro Web UI Kit',
    descriptionHTML: '<p>A futuristic UI kit designed for high-end web applications. Includes 50+ components.</p>',
    priceINR: 1499,
    currency: 'INR',
    category: 'Templates',
    tags: ['UI Kit', 'Web', 'React'],
    thumbnails: ['https://picsum.photos/800/600?random=1'],
    autoDeliver: true,
    stock: 999,
    visible: true,
    featured: true,
    rating: 4.8,
    reviewCount: 24,
    createdAt: Date.now() - 86400000 * 5
  },
  {
    id: 'p2',
    title: 'Cyberpunk Sound Pack',
    descriptionHTML: '<p>High-quality glitch and synthwave sound effects for game development.</p>',
    priceINR: 899,
    currency: 'INR',
    category: 'Audio',
    tags: ['SFX', 'Music', 'Assets'],
    thumbnails: ['https://picsum.photos/800/600?random=2'],
    autoDeliver: true,
    stock: 500,
    visible: true,
    featured: false,
    rating: 4.5,
    reviewCount: 12,
    createdAt: Date.now() - 86400000 * 2
  },
  {
    id: 'p3',
    title: 'Mastering TypeScript E-Book',
    descriptionHTML: '<p>Complete guide to becoming a TypeScript expert in 30 days.</p>',
    priceINR: 499,
    currency: 'INR',
    category: 'Education',
    tags: ['Coding', 'Book', 'TS'],
    thumbnails: ['https://picsum.photos/800/600?random=3'],
    autoDeliver: true,
    stock: 1000,
    visible: true,
    featured: true,
    rating: 5.0,
    reviewCount: 45,
    createdAt: Date.now() - 86400000 * 10
  }
];

export const DEFAULT_SETTINGS: SiteSettings = {
  siteTitle: 'Aristo-Store',
  logoUrl: 'https://cdn-icons-png.flaticon.com/512/3665/3665923.png',
  privacyPolicyHtml: '<h1>Privacy Policy</h1><p>We respect your privacy.</p>',
  termsHtml: '<h1>Terms of Service</h1><p>Usage agreement for our products.</p>',
  refundPolicyHtml: '<h1>Refund Policy</h1><p>Digital products are generally non-refundable.</p>',
  contactEmail: 'support@aristostore.com',
  contactPhone: '+91 9876543210',
  gstNumber: '22AAAAA0000A1Z5',
  youtubeChannel: 'https://youtube.com',
  telegramLink: 'https://t.me/aristo_store',
  socialLinks: [{ platform: 'Twitter', url: 'https://twitter.com' }],
  announcementsHtml: '🔥 New UI Kit Released! Get 20% off with code NEON20 🔥'
};
