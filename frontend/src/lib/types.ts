export interface Collection {
  id: number;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  image: string;
  startingPrice: number;
  itemCount: number;
  highlightTag: string;
  displayOrder: number;
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  collectionSlug: string;
  collectionName: string;
  priceInr: number;
  compareAtPriceInr: number | null;
  shortDescription: string;
  description: string;
  material: string;
  finish: string;
  sizes: string[];
  colors: string[];
  image: string;
  isFeatured: boolean;
  isNewArrival: boolean;
  inStock: boolean;
  customizable: boolean;
  displayOrder: number;
}

export interface FaqItem {
  id: number;
  category: string;
  question: string;
  answer: string;
  displayOrder: number;
}

export interface Testimonial {
  id: number;
  customerName: string;
  city: string;
  collectionBought: string;
  quote: string;
  rating: number;
  displayOrder: number;
}

export interface InquiryPayload {
  fullName: string;
  phone: string;
  email?: string;
  inquiryType: string;
  collectionInterest?: string;
  bangleSize?: string;
  quantity?: string;
  cityPincode?: string;
  message: string;
  website?: string;
}

export interface InquiryResponse {
  ok: boolean;
  referenceId?: string;
  whatsappUrl?: string;
  formattedMessage?: string;
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
}
