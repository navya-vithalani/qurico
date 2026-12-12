export type Category = 'wearable' | 'cipher' | 'relic' | 'kit';

export interface ProductFinish {
  id: string;
  label: string;
  hex: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  /** CSS object-position value when cropping a wider frame/asset, e.g. '50% 62%'. */
  position?: string;
  /** Optional scale multiplier when cropping out margins of a landing frame. */
  scale?: number;
}

export interface ProductOptions {
  finishes?: ProductFinish[];
  engraving?: { maxLength: number };
  note?: { maxLength: number };
}

export interface Product {
  slug: string;
  sku: string;
  name: string;
  category: Category;
  price: number;
  mrp?: number;
  description: string;
  materials: string[];
  tags: string[];
  images: ProductImage[];
  featured?: number;
  options: ProductOptions;
}

export interface Customisation {
  finish?: string;
  engraving?: string;
  note?: string;
}

export interface CartLine {
  id: string;
  slug: string;
  qty: number;
  custom: Customisation;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pin: string;
}

export interface OrderLine {
  slug: string;
  sku: string;
  name: string;
  image: ProductImage;
  unitPrice: number;
  qty: number;
  custom: Customisation;
}

export type PaymentMethod = 'upi' | 'card' | 'cod';

export interface Order {
  id: string;
  createdAt: string;
  lines: OrderLine[];
  subtotal: number;
  discount: number;
  delivery: number;
  total: number;
  couponCode?: string;
  address: Address;
  method: PaymentMethod;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
}

export interface SavedDesign {
  id: string;
  slug: string;
  label: string;
  custom: Customisation;
  savedAt: string;
}

export interface SampleReview {
  id: string;
  productSlug?: string;
  author: string;
  city: string;
  rating: number;
  quote: string;
  isSample: true;
}

export interface Offer {
  code: string;
  label: string;
  description: string;
  discountPercent: number;
}
