'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND, buildDirectWhatsAppUrl } from '@/lib/constants';
import { subscribeNewsletter } from '@/lib/api';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  async function handleSubscribe(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('submitting');
    const res = await subscribeNewsletter(email.trim());
    if (res.ok) {
      setStatus('success');
      setFeedback(res.message || 'Thank you for joining Blissful Bangles updates.');
      setEmail('');
    } else {
      setStatus('error');
      setFeedback(res.error || 'Please enter a valid email address.');
    }
  }

  return (
    <footer className="bg-blush text-cocoa border-t border-cocoa/12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3.5">
              <span className="w-12 h-12 rounded-full overflow-hidden border border-rose/45 shrink-0">
                <Image
                  src="/images/blissful-logo.webp"
                  alt="Blissful Bangles logo"
                  width={48}
                  height={48}
                  className="w-full h-full object-cover"
                />
              </span>
              <div>
                <span className="font-serif-display text-2xl block leading-tight text-cocoa">
                  {BRAND.name}
                </span>
                <span className="text-[11px] tracking-[0.14em] uppercase text-cocoa-muted">
                  {BRAND.tagline}
                </span>
              </div>
            </Link>
            <p className="text-sm text-cocoa-muted leading-relaxed max-w-sm">
              Hand-picked glass bangles, stone sets, rain drop textures, heart cuffs,
              anti-tarnish everyday staples, and customized valaikappu stacks — thoughtfully
              packed in Krishnagiri and delivered across India.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Blissful Bangles on Instagram"
                className="w-10 h-10 rounded-full border border-cocoa/20 flex items-center justify-center text-cocoa hover:bg-rose-dark hover:border-rose-dark hover:text-ivory transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                aria-label="Email Blissful Bangles"
                className="w-10 h-10 rounded-full border border-cocoa/20 flex items-center justify-center text-cocoa hover:bg-rose-dark hover:border-rose-dark hover:text-ivory transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={`tel:${BRAND.phoneRaw}`}
                aria-label="Call Blissful Bangles"
                className="w-10 h-10 rounded-full border border-cocoa/20 flex items-center justify-center text-cocoa hover:bg-rose-dark hover:border-rose-dark hover:text-ivory transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Collections Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[12px] font-sans font-semibold tracking-[0.14em] uppercase text-cocoa">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-cocoa-muted">
              <li>
                <Link href="/collections?category=glass-bangles" className="hover:text-rose-dark transition-colors">
                  Glass Bangles
                </Link>
              </li>
              <li>
                <Link href="/collections?category=stone-bangles" className="hover:text-rose-dark transition-colors">
                  Stone Bangles
                </Link>
              </li>
              <li>
                <Link href="/collections?category=rain-drop-bangles" className="hover:text-rose-dark transition-colors">
                  Rain Drop Bangles
                </Link>
              </li>
              <li>
                <Link href="/collections?category=heart-bangles" className="hover:text-rose-dark transition-colors">
                  Heart Bangles
                </Link>
              </li>
              <li>
                <Link href="/collections?category=anti-tarnish-collections" className="hover:text-rose-dark transition-colors">
                  Anti-Tarnish
                </Link>
              </li>
              <li>
                <Link href="/collections?category=customized-valaikappu-bangles" className="hover:text-rose-dark transition-colors">
                  Valaikappu Sets
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links & Studio */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[12px] font-sans font-semibold tracking-[0.14em] uppercase text-cocoa">
              Visit &amp; Connect
            </h3>
            <ul className="space-y-3 text-sm text-cocoa-muted">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-rose-dark mt-0.5 shrink-0" aria-hidden="true" />
                <a
                  href={BRAND.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-rose-dark transition-colors"
                >
                  {BRAND.addressLine1}, {BRAND.city}, {BRAND.state}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-rose-dark shrink-0" aria-hidden="true" />
                <a href={`tel:${BRAND.phoneRaw}`} className="hover:text-rose-dark transition-colors">
                  {BRAND.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-rose-dark shrink-0" aria-hidden="true" />
                <a href={`mailto:${BRAND.email}`} className="hover:text-rose-dark transition-colors break-all">
                  {BRAND.email}
                </a>
              </li>
            </ul>
            <div className="pt-2 flex flex-wrap gap-x-5 gap-y-2 text-xs tracking-[0.08em] uppercase text-cocoa">
              <Link href="/about" className="hover:text-rose-dark transition-colors">
                About Us
              </Link>
              <Link href="/support" className="hover:text-rose-dark transition-colors">
                Support
              </Link>
              <a
                href={buildDirectWhatsAppUrl(`Hello ${BRAND.name}! I have a question.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-rose-dark transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[12px] font-sans font-semibold tracking-[0.14em] uppercase text-cocoa">
              New Drop Alerts
            </h3>
            <p className="text-sm text-cocoa-muted leading-relaxed">
              Hear first about festive glass colours, bridal stacks, and seasonal offers.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5" noValidate>
              <div className="flex items-center border-b border-cocoa/35 focus-within:border-rose-dark transition-colors">
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  autoComplete="email"
                  className="w-full bg-transparent py-2.5 text-sm text-cocoa placeholder:text-cocoa-muted/80 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  aria-label="Subscribe"
                  className="p-2 text-cocoa hover:text-rose-dark transition-colors disabled:opacity-50"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              {feedback && (
                <p
                  role="status"
                  className={`text-xs ${status === 'success' ? 'text-cocoa font-medium' : 'text-rose-deep'}`}
                >
                  {feedback}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Copyright Hairline */}
        <div className="mt-14 pt-6 border-t border-cocoa/14 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cocoa-muted">
          <p>&copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p>Indira Nagar, Collector Office, Krishnagiri · Pan-India Delivery</p>
        </div>
      </div>
    </footer>
  );
}
