'use client';

import { MessageCircle } from 'lucide-react';
import { BRAND, buildDirectWhatsAppUrl } from '@/lib/constants';

export default function FloatingWhatsApp() {
  const url = buildDirectWhatsAppUrl(
    `Hello ${BRAND.name}! I am visiting your website and would like help choosing bangles.`
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Blissful Bangles on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-cocoa text-ivory px-4 py-3 text-xs tracking-[0.08em] uppercase shadow-[0_8px_24px_rgba(66,52,84,0.22)] hover:bg-rose-dark transition-colors duration-300"
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
