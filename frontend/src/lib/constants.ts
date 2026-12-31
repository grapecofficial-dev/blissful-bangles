export const BRAND = {
  name: 'Blissful Bangles',
  tagline: 'Bangles for Every Beautiful You',
  phoneRaw: '9150653410',
  phoneDisplay: '+91 91506 53410',
  whatsappNumber: '919150653410',
  email: 'raguvino1817@gmail.com',
  addressLine1: 'Indira Nagar, Collector Office',
  addressLine2: 'Krishnagiri, Tamil Nadu 635001, India',
  city: 'Krishnagiri',
  state: 'Tamil Nadu',
  country: 'India',
  instagramHandle: '@blissful_bangles_drops_',
  instagramUrl: 'https://www.instagram.com/blissful_bangles_drops_',
  hours: 'Mon – Sun, 9:30 AM – 8:30 PM IST',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://blissful-bangles.grapecofficial.workers.dev',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=Indira+Nagar+Collector+Office+Krishnagiri+Tamil+Nadu',
} as const;

export const BANGLE_SIZES = [
  { size: '2.2', innerDiameterInches: '2.125 in', innerDiameterCm: '5.4 cm', fitNote: 'Extra small / Petite wrists' },
  { size: '2.4', innerDiameterInches: '2.25 in', innerDiameterCm: '5.7 cm', fitNote: 'Small / Most common teen & slim wrists' },
  { size: '2.6', innerDiameterInches: '2.375 in', innerDiameterCm: '6.0 cm', fitNote: 'Medium / Most popular Indian size' },
  { size: '2.8', innerDiameterInches: '2.50 in', innerDiameterCm: '6.4 cm', fitNote: 'Large / Comfortable everyday fit' },
  { size: '2.10', innerDiameterInches: '2.625 in', innerDiameterCm: '6.7 cm', fitNote: 'Extra large / Relaxed fit' },
] as const;

export const INQUIRY_TYPES = [
  'General Inquiry',
  'Order Placement',
  'Customized Valaikappu Set',
  'Bulk / Return Gift Order',
  'Size & Fit Help',
  'Delivery & Support',
] as const;

/**
 * Safe client-side WhatsApp link builder pinned exclusively to the store's number.
 */
export function buildDirectWhatsAppUrl(message: string): string {
  const safeDigits = BRAND.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${safeDigits}?text=${encodeURIComponent(message.slice(0, 1200))}`;
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
