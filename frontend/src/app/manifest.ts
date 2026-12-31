import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Blissful Bangles',
    short_name: 'Blissful',
    description:
      'Online bangles boutique in Krishnagiri offering glass bangles, stone bangles, rain drop bangles, heart bangles, anti-tarnish collections, and customized valaikappu bangles across India.',
    start_url: '/',
    display: 'standalone',
    background_color: '#fff8f2',
    theme_color: '#b76e79',
    icons: [
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/images/blissful-logo.webp',
        sizes: '1024x1024',
        type: 'image/webp',
      },
    ],
  };
}
