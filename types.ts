
export interface Product {
  id: string;
  title: string;
  descriptionHTML: string;
  priceINR: number;
  currency: 'INR';
  category: string;
  tags: string[];
  thumbnails: string[];
  paymentLink?: string;
  downloadLink?: string;
  autoDeliver: boolean;
  stock: number;
  visible: boolean;
  featured: boolean;
  rating: number;
  reviewCount: number;
  createdAt: number;
}

export interface Order {
  id: string;
  userId: string;
  products: { productId: string; quantity: number; price: number; title: string }[];
  amount: number;
  status: 'pending' | 'paid' | 'fulfilled' | 'refunded';
  paymentInfo?: any;
  createdAt: number;
  deliveredAt?: number;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  phone?: string;
  isAdmin: boolean;
  wishlist: string[];
  createdAt: number;
}

export interface SiteSettings {
  siteTitle: string;
  logoUrl: string;
  privacyPolicyHtml: string;
  termsHtml: string;
  refundPolicyHtml: string;
  contactEmail: string;
  contactPhone: string;
  gstNumber: string;
  youtubeChannel: string;
  telegramLink: string;
  socialLinks: { platform: string; url: string }[];
  announcementsHtml: string;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  imageUrls: string[];
  status: 'pending' | 'approved' | 'rejected';
  createdAt: number;
}

export interface Coupon {
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  minAmount?: number;
  expiry: number;
  usageLimit?: number;
  usedCount: number;
}
