'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BRAND, buildDirectWhatsAppUrl } from '@/lib/constants';
import { BANGLE_EASE } from '@/components/motion/BangleMotion';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/collections', label: 'Collections' },
  { href: '/about', label: 'About' },
  { href: '/support', label: 'Support' },
] as const;

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const quickWaUrl = buildDirectWhatsAppUrl(
    `Hello ${BRAND.name}! I would like to explore your latest bangle collections.`
  );

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? 'bg-ivory/95 border-b border-gold/40 shadow-[0_2px_18px_rgba(66,52,84,0.06)] backdrop-blur-[6px]'
          : 'bg-ivory border-b border-gold/30'
      }`}
    >
      {/* Subtle Top Announcement Strip (hidden on mobile) */}
      <div className="hidden sm:block bg-blush-light text-cocoa text-[12px] tracking-[0.06em] py-1.5 px-4 text-center border-b border-cocoa/8">
        <span>Delivery across India from Krishnagiri</span>
        <span className="mx-2 text-gold-dark" aria-hidden="true">·</span>
        <Link href="/support" className="underline underline-offset-4 hover:text-rose-dark transition-colors">
          Custom Valaikappu Orders Open
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 shrink-0 group focus-visible:rounded-full"
          aria-label="Blissful Bangles Home"
        >
          <span className="relative w-11 h-11 rounded-full overflow-hidden border border-gold/75 shrink-0 transition-transform duration-500 group-hover:scale-[1.04]">
            <Image
              src="/images/blissful-logo.webp"
              alt="Blissful Bangles Logo"
              width={44}
              height={44}
              priority
              className="w-full h-full object-cover"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif-display text-[22px] sm:text-[24px] tracking-[0.01em] text-cocoa">
              {BRAND.name}
            </span>
            <span className="text-[10px] tracking-[0.18em] uppercase text-cocoa-muted mt-0.5 hidden sm:block">
              Krishnagiri
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-9" aria-label="Main navigation">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-[13px] tracking-[0.12em] uppercase transition-colors ${
                  active ? 'text-rose-dark font-medium' : 'text-cocoa hover:text-rose-dark'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-line"
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-rose-dark"
                    transition={{ duration: 0.35, ease: BANGLE_EASE }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Action */}
        <div className="flex items-center gap-3">
          <a
            href={quickWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-rose-dark text-ivory text-[12px] tracking-[0.1em] uppercase hover:bg-rose-deep transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-cocoa/18 text-cocoa hover:bg-blush-light transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: BANGLE_EASE }}
            className="md:hidden overflow-hidden bg-ivory border-t border-cocoa/10"
          >
            <nav className="px-6 py-5 flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`py-3 text-[15px] tracking-[0.08em] uppercase border-b border-cocoa/8 last:border-b-0 ${
                      active ? 'text-rose-dark font-medium' : 'text-cocoa'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <a
                href={quickWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-rose-dark text-ivory text-[13px] tracking-[0.1em] uppercase"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
