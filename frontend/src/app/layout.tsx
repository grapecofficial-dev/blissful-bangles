import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, DM_Sans } from 'next/font/google';
import './globals.css';
import BlissfulPreloader from '@/components/preloader/BlissfulPreloader';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingWhatsApp from '@/components/sections/FloatingWhatsApp';
import { BRAND } from '@/lib/constants';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#faf7ff',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.siteUrl),
  title: {
    default: `${BRAND.name} — Glass, Stone, Rain Drop & Custom Valaikappu Bangles`,
    template: `%s | ${BRAND.name}`,
  },
  description:
    'Shop beautiful glass bangles, stone bangles, rain drop bangles, heart bangles, anti-tarnish collections, and customized valaikappu bangles from Blissful Bangles in Krishnagiri. Affordable prices, custom orders, and pan-India delivery.',
  keywords: [
    'Blissful Bangles',
    'Krishnagiri bangles store',
    'online bangles India',
    'glass bangles',
    'stone bangles',
    'rain drop bangles',
    'heart bangles',
    'anti-tarnish bangles',
    'customized valaikappu bangles',
    'baby shower bangles Tamil Nadu',
    'bridal bangle set online',
  ],
  authors: [{ name: BRAND.name }],
  creator: BRAND.name,
  publisher: BRAND.name,
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' },
      { url: '/icon.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: ['/favicon.ico'],
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: BRAND.siteUrl,
    siteName: BRAND.name,
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description:
      'Trendy glass, stone, rain drop, heart, anti-tarnish, and customized valaikappu bangles with delivery across India.',
    images: [
      {
        url: '/images/hero-bangles.webp',
        width: 1600,
        height: 900,
        alt: 'Blissful Bangles editorial collection worn with ivory silk saree',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description:
      'Glass, stone, rain drop, heart, anti-tarnish & custom valaikappu bangles delivered across India.',
    images: ['/images/hero-bangles.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'JewelryStore',
    name: BRAND.name,
    description:
      'Online bangles store offering glass bangles, stone bangles, rain drop bangles, heart bangles, anti-tarnish collections, and customized valaikappu bangles with delivery across India.',
    url: BRAND.siteUrl,
    telephone: BRAND.phoneDisplay,
    email: BRAND.email,
    image: `${BRAND.siteUrl}/images/hero-bangles.webp`,
    logo: `${BRAND.siteUrl}/images/blissful-logo.webp`,
    priceRange: '₹149 - ₹1599',
    address: {
      '@type': 'PostalAddress',
      streetAddress: BRAND.addressLine1,
      addressLocality: BRAND.city,
      addressRegion: BRAND.state,
      postalCode: '635001',
      addressCountry: 'IN',
    },
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    sameAs: [BRAND.instagramUrl],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '09:30',
      closes: '20:30',
    },
  };

  return (
    <html lang="en-IN" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-ivory text-cocoa">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <BlissfulPreloader logoSrc="/images/blissful-logo-preloader.webp" once={false} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-cocoa focus:text-ivory focus:rounded-full"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
