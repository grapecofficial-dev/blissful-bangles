import { Suspense } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import {
  Clock,
  Gift,
  Instagram,
  Mail,
  MapPin,
  PackageCheck,
  Phone,
  RefreshCw,
  Ruler,
} from 'lucide-react';
import { getFaqs } from '@/lib/api';
import { BRAND } from '@/lib/constants';
import { BangleArcDivider, Reveal } from '@/components/motion/BangleMotion';
import WhatsAppSupportForm from '@/components/sections/WhatsAppSupportForm';
import SizeGuideSection from '@/components/sections/SizeGuideSection';
import FaqAccordion from '@/components/sections/FaqAccordion';

export const metadata: Metadata = {
  title: 'Customer Support & WhatsApp Orders',
  description:
    'Contact Blissful Bangles in Indira Nagar, Collector Office, Krishnagiri. Send custom valaikappu, bulk return gift, sizing, or order inquiries directly to WhatsApp (+91 91506 53410).',
  alternates: { canonical: '/support' },
};

export default async function SupportPage() {
  const faqs = await getFaqs();

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BRAND.siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Support', item: `${BRAND.siteUrl}/support` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* SECTION 1: Support Hero */}
      <section className="bg-blush-light border-b border-cocoa/10 py-16 lg:py-22">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 text-center space-y-4">
          <p className="text-[11px] tracking-[0.22em] uppercase text-rose-dark font-medium">
            Personal Assistance
          </p>
          <h1 className="font-serif-display text-5xl sm:text-6xl leading-[1.06] text-cocoa">
            Customer Support
          </h1>
          <BangleArcDivider />
          <p className="text-[15px] sm:text-base text-cocoa-muted max-w-2xl mx-auto leading-relaxed">
            Have a question about bangle sizes, saree-matched valaikappu sets, bulk return gifts,
            or your delivery? Send us a message below and continue instantly on WhatsApp.
          </p>
        </div>
      </section>

      {/* SECTION 2: Connected WhatsApp Inquiry Form + Live Preview */}
      <section className="bg-ivory py-16 lg:py-22">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Suspense fallback={<div className="py-12 text-center text-sm text-cocoa-muted">Loading support form...</div>}>
            <WhatsAppSupportForm />
          </Suspense>
        </div>
      </section>

      {/* SECTION 3: Direct Contact Details & Krishnagiri Studio Info */}
      <section className="bg-blush py-16 lg:py-20 border-y border-cocoa/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-2.5 border-t border-cocoa/20 pt-5">
              <Phone className="w-5 h-5 text-rose-dark" strokeWidth={1.5} aria-hidden="true" />
              <h2 className="font-serif-display text-2xl text-cocoa">Phone &amp; WhatsApp</h2>
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="text-sm text-cocoa hover:text-rose-dark transition-colors block font-medium"
              >
                {BRAND.phoneDisplay}
              </a>
              <p className="text-xs text-cocoa-muted">Fastest response for shade matching &amp; orders</p>
            </div>

            <div className="space-y-2.5 border-t border-cocoa/20 pt-5">
              <Mail className="w-5 h-5 text-rose-dark" strokeWidth={1.5} aria-hidden="true" />
              <h2 className="font-serif-display text-2xl text-cocoa">Email</h2>
              <a
                href={`mailto:${BRAND.email}`}
                className="text-sm text-cocoa hover:text-rose-dark transition-colors block break-all font-medium"
              >
                {BRAND.email}
              </a>
              <p className="text-xs text-cocoa-muted">For formal bulk quotes &amp; collaboration inquiries</p>
            </div>

            <div className="space-y-2.5 border-t border-cocoa/20 pt-5">
              <MapPin className="w-5 h-5 text-rose-dark" strokeWidth={1.5} aria-hidden="true" />
              <h2 className="font-serif-display text-2xl text-cocoa">Location</h2>
              <a
                href={BRAND.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-cocoa hover:text-rose-dark transition-colors block font-medium"
              >
                {BRAND.addressLine1}, {BRAND.city}
              </a>
              <p className="text-xs text-cocoa-muted">Tamil Nadu 635001 · Shipping across India</p>
            </div>

            <div className="space-y-2.5 border-t border-cocoa/20 pt-5">
              <Clock className="w-5 h-5 text-rose-dark" strokeWidth={1.5} aria-hidden="true" />
              <h2 className="font-serif-display text-2xl text-cocoa">Hours &amp; Social</h2>
              <p className="text-sm text-cocoa font-medium">{BRAND.hours}</p>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-rose-dark hover:text-rose-deep"
              >
                <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{BRAND.instagramHandle}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 4: Quick Help Topics */}
      <section className="bg-ivory py-16 lg:py-22 border-b border-cocoa/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <Reveal className="max-w-2xl space-y-2">
            <p className="text-[11px] tracking-[0.2em] uppercase text-rose-dark font-medium">
              Common Requests
            </p>
            <h2 className="font-serif-display text-4xl text-cocoa">How Our Team Helps</h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Ruler,
                title: 'Size Confirmation',
                desc: 'Unsure between 2.4 and 2.6? Share a ruler measurement photo and we verify fit before packing.',
              },
              {
                icon: Gift,
                title: 'Valaikappu Matching',
                desc: 'Send your saree image in natural light — we reply with curated bangle stack previews.',
              },
              {
                icon: PackageCheck,
                title: 'Tracking Updates',
                desc: 'Tracking numbers are sent directly on WhatsApp the moment your box leaves Krishnagiri.',
              },
              {
                icon: RefreshCw,
                title: 'Breakage Support',
                desc: 'Share a quick continuous unboxing video within 24 hours if any glass bangle arrives damaged.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-ivory-soft border border-cocoa/10 p-6 space-y-3">
                  <Icon className="w-5 h-5 text-rose-dark" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="font-serif-display text-2xl text-cocoa">{item.title}</h3>
                  <p className="text-sm text-cocoa-muted leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: Interactive Bangle Size Guide */}
      <SizeGuideSection backgroundClass="bg-ivory-soft" />

      {/* SECTION 6: Shipping, Packaging & Replacement Policy */}
      <section className="bg-ivory py-20 border-t border-cocoa/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-5 relative aspect-[4/3] overflow-hidden border border-cocoa/10">
            <Image
              src="/images/editorial-packaging.webp"
              alt="Secure blush pink box packaging protecting delicate glass and stone bangles"
              fill
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7 space-y-5">
            <p className="text-[11px] tracking-[0.2em] uppercase text-rose-dark font-medium">
              Policies &amp; Care
            </p>
            <h2 className="font-serif-display text-4xl text-cocoa">
              Shipping &amp; Safe-Arrival Promise
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 text-sm border-t border-cocoa/12">
              <div className="pt-3">
                <dt className="font-serif-display text-xl text-cocoa">Dispatch Time</dt>
                <dd className="text-cocoa-muted mt-1 leading-relaxed">
                  Ready stock ships in 1–2 working days. Customized valaikappu sets take 3–5 days.
                </dd>
              </div>
              <div className="pt-3">
                <dt className="font-serif-display text-xl text-cocoa">Delivery Across India</dt>
                <dd className="text-cocoa-muted mt-1 leading-relaxed">
                  Tamil Nadu &amp; South India: 2–4 days. Rest of India: 4–7 working days via trusted couriers.
                </dd>
              </div>
              <div>
                <dt className="font-serif-display text-xl text-cocoa">Protective Packaging</dt>
                <dd className="text-cocoa-muted mt-1 leading-relaxed">
                  Individually bubble-wrapped layers tucked inside crush-resistant rigid boxes.
                </dd>
              </div>
              <div>
                <dt className="font-serif-display text-xl text-cocoa">Replacement Policy</dt>
                <dd className="text-cocoa-muted mt-1 leading-relaxed">
                  A continuous unboxing video helps us process swift replacements for any transit damage.
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* SECTION 7: Support FAQs */}
      <FaqAccordion items={faqs} backgroundClass="bg-blush-light" />
    </>
  );
}
