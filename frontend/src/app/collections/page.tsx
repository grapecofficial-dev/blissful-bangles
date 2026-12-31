import { Suspense } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Gift, ShieldCheck, Sparkles } from 'lucide-react';
import { getCollections, getFaqs, getProducts } from '@/lib/api';
import { BRAND } from '@/lib/constants';
import { BangleArcDivider, Reveal } from '@/components/motion/BangleMotion';
import CollectionsBrowser from '@/components/sections/CollectionsBrowser';
import SizeGuideSection from '@/components/sections/SizeGuideSection';
import FaqAccordion from '@/components/sections/FaqAccordion';

export const metadata: Metadata = {
  title: 'Shop Bangle Collections',
  description:
    'Browse Blissful Bangles collections: glass bangles, stone bangles, rain drop bangles, heart bangles, anti-tarnish cuffs, and customized valaikappu sets delivered across India.',
  alternates: { canonical: '/collections' },
};

export default async function CollectionsPage() {
  const [collections, products, faqs] = await Promise.all([
    getCollections(),
    getProducts(),
    getFaqs(),
  ]);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BRAND.siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Collections', item: `${BRAND.siteUrl}/collections` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* SECTION 1: Editorial Collections Hero */}
      <section className="bg-blush-light border-b border-cocoa/10 py-16 lg:py-22">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 text-center space-y-4">
          <p className="text-[11px] tracking-[0.22em] uppercase text-rose-dark font-medium">
            Curated Catalogue
          </p>
          <h1 className="font-serif-display text-5xl sm:text-6xl leading-[1.06] text-cocoa">
            Our Bangle Collections
          </h1>
          <BangleArcDivider />
          <p className="text-[15px] sm:text-base text-cocoa-muted max-w-2xl mx-auto leading-relaxed">
            Explore everyday anti-tarnish staples, shimmering rain drop stacks, romantic heart
            cuffs, bridal stone kadas, and saree-matched customized valaikappu sets.
          </p>
        </div>
      </section>

      {/* SECTION 2: Interactive Filterable Catalog */}
      <Suspense fallback={<div className="py-20 text-center text-sm text-cocoa-muted">Loading bangles...</div>}>
        <CollectionsBrowser collections={collections} initialProducts={products} />
      </Suspense>

      {/* SECTION 3: Collection Comparison Notes (Editorial 3-column hairline layout) */}
      <section className="bg-ivory-soft border-y border-cocoa/10 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="space-y-2.5 border-t border-rose/50 pt-5">
              <Sparkles className="w-5 h-5 text-rose-dark" strokeWidth={1.5} aria-hidden="true" />
              <h2 className="font-serif-display text-2xl text-cocoa">Glass &amp; Rain Drop</h2>
              <p className="text-sm text-cocoa-muted leading-relaxed">
                Classic lightweight feel and soft daylight shimmer across dozens of shades — ideal
                for mixing, matching sarees, and festive layering.
              </p>
            </div>
            <div className="space-y-2.5 border-t border-rose/50 pt-5">
              <ShieldCheck className="w-5 h-5 text-rose-dark" strokeWidth={1.5} aria-hidden="true" />
              <h2 className="font-serif-display text-2xl text-cocoa">Heart &amp; Anti-Tarnish</h2>
              <p className="text-sm text-cocoa-muted leading-relaxed">
                Crafted from 316L stainless steel with PVD rose gold and champagne finishes built
                to resist sweat, humidity, and daily wear.
              </p>
            </div>
            <div className="space-y-2.5 border-t border-rose/50 pt-5">
              <Gift className="w-5 h-5 text-rose-dark" strokeWidth={1.5} aria-hidden="true" />
              <h2 className="font-serif-display text-2xl text-cocoa">Stone &amp; Valaikappu</h2>
              <p className="text-sm text-cocoa-muted leading-relaxed">
                Statement zircon kadas and bespoke baby-shower stacks paired with ribbon-tied
                guest pouches for memorable celebrations.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 4: Customized Valaikappu & Bulk Orders Split Banner */}
      <section className="bg-blush py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6 relative aspect-[4/3] overflow-hidden border border-cocoa/12 bg-ivory">
            <Image
              src="/images/col-valaikappu.webp"
              alt="Custom saree-matched valaikappu bangle stacks with traditional green and rani pink glass"
              fill
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 space-y-5">
            <p className="text-[11px] tracking-[0.2em] uppercase text-rose-dark font-medium">
              Bulk &amp; Event Customization
            </p>
            <h2 className="font-serif-display text-4xl sm:text-5xl leading-[1.08] text-cocoa">
              Planning a Valaikappu or Wedding?
            </h2>
            <p className="text-[15px] text-cocoa leading-relaxed">
              We craft personalized stacks for brides and moms-to-be as well as thoughtfully
              packed return-gift pouches (10 to 200+ sets) with special event pricing.
            </p>
            <div className="pt-2 flex flex-wrap gap-3.5">
              <Link
                href="/support?type=Bulk%20%2F%20Return%20Gift%20Order"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-cocoa text-ivory text-[12px] tracking-[0.12em] uppercase hover:bg-rose-dark transition-colors"
              >
                <span>Request Custom Quote</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 5: Interactive Bangle Size Guide */}
      <SizeGuideSection backgroundClass="bg-ivory" />

      {/* SECTION 6: Safe Pan-India Packaging Story */}
      <section className="bg-ivory-soft py-20 lg:py-24 border-y border-cocoa/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6 space-y-4 order-2 lg:order-1">
            <p className="text-[11px] tracking-[0.2em] uppercase text-rose-dark font-medium">
              Zero-Worry Dispatch
            </p>
            <h2 className="font-serif-display text-4xl sm:text-5xl leading-[1.08] text-cocoa">
              Wrapped With Care for Every Mile
            </h2>
            <p className="text-[15px] text-cocoa-muted leading-relaxed">
              Fragile glass bangles require extra patience. Each order from our Krishnagiri studio
              is inspected bangle-by-bangle, cushioned individually in multi-layer bubble sleeves,
              and tucked inside rigid gift-ready boxes before courier pickup.
            </p>
            <Link
              href="/support"
              className="editorial-link text-[12px] tracking-[0.14em] uppercase text-rose-dark font-medium pt-1"
            >
              <span>Shipping &amp; Replacement Info</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 relative aspect-[4/3] overflow-hidden border border-cocoa/10 order-1 lg:order-2">
            <Image
              src="/images/editorial-packaging.webp"
              alt="Blissful Bangles blush pink rigid box lined with satin cushion holding delicate bangles"
              fill
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover"
            />
          </Reveal>
        </div>
      </section>

      {/* SECTION 7: Collections FAQ */}
      <FaqAccordion items={faqs} backgroundClass="bg-ivory" />
    </>
  );
}
