import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin, MessageCircle, Star } from 'lucide-react';
import { getTestimonials } from '@/lib/api';
import { BRAND, buildDirectWhatsAppUrl } from '@/lib/constants';
import { BangleArcDivider, Reveal, StaggerGrid, StaggerItem } from '@/components/motion/BangleMotion';
import SizeGuideSection from '@/components/sections/SizeGuideSection';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Meet Blissful Bangles in Indira Nagar, Collector Office, Krishnagiri — our story, bangle craftsmanship, saree-matching process, care guide, and pan-India delivery promise.',
  alternates: { canonical: '/about' },
};

const CRAFT_CHAPTERS = [
  {
    title: 'Glass & Rain Drop Bangles',
    eyebrow: 'Everyday Colour & Shimmer',
    body: 'We curate smooth-rimmed soda-lime glass bangles and frosted rain drop finishes chosen for lightweight comfort, rich pigment, and that unmistakable gentle chime during festivals and family gatherings.',
    image: '/images/col-raindrop.webp',
    alt: 'Frosted shimmer rain drop bangles on a blush ceramic dish',
  },
  {
    title: 'Stone, Heart & Anti-Tarnish',
    eyebrow: 'Modern Meets Heirloom',
    body: 'From sparkling zircon bridal kadas to waterproof 316L stainless steel heart cuffs, our modern pieces bridge office wear, college outfits, and grand wedding receptions without inflating prices.',
    image: '/images/col-antitarnish.webp',
    alt: 'Sleek anti-tarnish rose gold and champagne bangles on travertine stone',
  },
  {
    title: 'Customized Valaikappu Stacks',
    eyebrow: 'Tailored in Krishnagiri',
    body: 'Our heart lies in bespoke valaikappu orders. Send us your saree photograph and we thoughtfully pair traditional green, rani pink, pearl dividers, zari wraps, and ribbon-tied guest return-gift pouches.',
    image: '/images/col-valaikappu.webp',
    alt: 'Customized emerald, rani pink and gold valaikappu bangle stacks with jasmine buds',
  },
];

const BRAND_PILLARS = [
  {
    num: '01',
    title: 'Honest, Affordable Pricing',
    description:
      'Every set is priced transparently starting from ₹149 so you can build full festive stacks and thoughtful gifts without stretching your budget.',
  },
  {
    num: '02',
    title: 'Personal Shade Matching',
    description:
      'Instead of guessing from tiny thumbnails, we share real daylight stack combinations on WhatsApp before your order is packed.',
  },
  {
    num: '03',
    title: 'Quality Checked by Hand',
    description:
      'Before leaving Indira Nagar, Krishnagiri, every bangle is inspected for smooth inner edges, stone security, and uniform finish.',
  },
  {
    num: '04',
    title: 'Safe Pan-India Delivery',
    description:
      'Multi-layer cushioning inside sturdy boxes protects even delicate glass stacks from Krishnagiri to doorsteps across India.',
  },
];

const CARE_GUIDE = [
  {
    category: 'Glass & Rain Drop Bangles',
    tip: 'Slide gently over your hand using a drop of moisturizer or silk cloth. Store upright in cushioned boxes away from heavy metal pieces.',
  },
  {
    category: 'Stone & Kundan Kadas',
    tip: 'Spritz perfume and apply lotions before putting stone bangles on. Wipe gently with a soft cotton cloth after celebrations to preserve sparkle.',
  },
  {
    category: 'Anti-Tarnish & Heart Cuffs',
    tip: 'Water and sweat resistant for daily wear. Rinse gently if exposed to salt water or harsh soaps, pat dry, and keep in individual pouches.',
  },
  {
    category: 'Silk-Thread Valaikappu Sets',
    tip: 'Keep away from direct soaking water to maintain silk sheen and zari crispness. Air dry briefly after long events before storing.',
  },
];

export default async function AboutPage() {
  const testimonials = await getTestimonials();

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BRAND.siteUrl },
      { '@type': 'ListItem', position: 2, name: 'About', item: `${BRAND.siteUrl}/about` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* SECTION 1: About Editorial Hero */}
      <section className="bg-blush-light border-b border-cocoa/10 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[11px] tracking-[0.22em] uppercase text-rose-dark font-medium">
              Our Story · Krishnagiri
            </p>
            <h1 className="font-serif-display text-5xl sm:text-6xl leading-[1.04] text-cocoa">
              Bangles for Every Beautiful You
            </h1>
            <p className="text-base text-cocoa-muted leading-relaxed max-w-lg">
              Born out of a love for colour, tradition, and effortless everyday styling,
              Blissful Bangles brings curated glass, stone, rain drop, heart, anti-tarnish, and
              customized valaikappu bangles straight to your doorstep across India.
            </p>
            <div className="flex items-center gap-2 text-xs tracking-[0.12em] uppercase text-cocoa">
              <MapPin className="w-4 h-4 text-rose-dark shrink-0" aria-hidden="true" />
              <span>{BRAND.addressLine1}, {BRAND.city}</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] max-w-md mx-auto lg:ml-auto lg:mr-0 overflow-hidden border border-cocoa/12 bg-ivory">
              <Image
                src="/images/editorial-bridal-hands.webp"
                alt="Graceful Indian woman wearing rose stone and pearl glass bangles from Blissful Bangles"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 460px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Krishnagiri Roots & Story */}
      <section className="bg-ivory py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 relative aspect-[4/3] overflow-hidden border border-cocoa/10 bg-blush-light">
            <Image
              src="/images/editorial-craft.webp"
              alt="Blissful Bangles curation desk with pastel glass bangles, pearls, and sizing mandrel"
              fill
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 space-y-5">
            <p className="text-[11px] tracking-[0.2em] uppercase text-rose-dark font-medium">
              Where It Began
            </p>
            <h2 className="font-serif-display text-4xl sm:text-5xl leading-[1.08] text-cocoa">
              Rooted in Warmth, Craft &amp; Celebration
            </h2>
            <p className="text-[15px] text-cocoa-muted leading-relaxed">
              In South Indian homes, bangles are never just accessories — they mark quiet
              mornings, joyful valaikappu blessings, wedding laughter, and thoughtful gifts
              between sisters and friends. From our studio near the Collector Office in Indira
              Nagar, Krishnagiri, we set out to make finding the right shade, fit, and price
              simple and personal online.
            </p>
            <p className="text-[15px] text-cocoa-muted leading-relaxed">
              Whether you are picking a single anti-tarnish rose gold cuff for daily office
              wear or matching fifty guests&apos; valaikappu return gifts to a Kanjeevaram
              border, every message on WhatsApp is answered personally by our team.
            </p>
          </Reveal>
        </div>
      </section>

      {/* SECTION 3: Alternating Craft Chapters (non-repetitive editorial rows) */}
      <section className="bg-ivory-soft py-20 lg:py-28 border-y border-cocoa/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-20">
          <Reveal className="text-center max-w-2xl mx-auto space-y-3">
            <p className="text-[11px] tracking-[0.2em] uppercase text-rose-dark font-medium">
              What We Curate
            </p>
            <h2 className="font-serif-display text-4xl sm:text-5xl text-cocoa">
              Six Styles, One Thoughtful Aesthetic
            </h2>
            <BangleArcDivider className="pt-1" />
          </Reveal>

          {CRAFT_CHAPTERS.map((chapter, index) => {
            const reversed = index % 2 === 1;
            return (
              <div
                key={chapter.title}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                <Reveal
                  className={`lg:col-span-5 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="relative aspect-[3/4] max-w-sm mx-auto overflow-hidden border border-cocoa/10 bg-ivory">
                    <Image
                      src={chapter.image}
                      alt={chapter.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 400px"
                      className="object-cover"
                    />
                  </div>
                </Reveal>
                <Reveal
                  delay={0.08}
                  className={`lg:col-span-7 space-y-4 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <p className="text-[11px] tracking-[0.2em] uppercase text-rose-dark font-medium">
                    {chapter.eyebrow}
                  </p>
                  <h3 className="font-serif-display text-4xl sm:text-[42px] leading-tight text-cocoa">
                    {chapter.title}
                  </h3>
                  <p className="text-[15px] text-cocoa-muted leading-relaxed max-w-xl">
                    {chapter.body}
                  </p>
                  <Link
                    href="/collections"
                    className="editorial-link text-[12px] tracking-[0.14em] uppercase text-rose-dark font-medium pt-2"
                  >
                    <span>Browse Collection</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </Reveal>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: Brand Promise Pillars (01–04 typographic grid) */}
      <section className="bg-ivory py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="max-w-xl space-y-3">
            <p className="text-[11px] tracking-[0.2em] uppercase text-rose-dark font-medium">
              Our Promise
            </p>
            <h2 className="font-serif-display text-4xl sm:text-5xl text-cocoa">
              Why Shoppers Return to Us
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {BRAND_PILLARS.map((pillar) => (
              <StaggerItem key={pillar.num} className="border-t border-cocoa/18 pt-6 space-y-3">
                <span className="font-serif-display text-3xl text-rose">{pillar.num}</span>
                <h3 className="font-serif-display text-2xl leading-snug text-cocoa">
                  {pillar.title}
                </h3>
                <p className="text-sm text-cocoa-muted leading-relaxed">
                  {pillar.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 5: Interactive Size Guide */}
      <SizeGuideSection backgroundClass="bg-blush-light" />

      {/* SECTION 6: Care & Packaging Guide */}
      <section className="bg-ivory py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-5 space-y-5">
            <p className="text-[11px] tracking-[0.2em] uppercase text-rose-dark font-medium">
              Keep Them Shining
            </p>
            <h2 className="font-serif-display text-4xl sm:text-5xl leading-[1.08] text-cocoa">
              Care &amp; Storage Guide
            </h2>
            <p className="text-[15px] text-cocoa-muted leading-relaxed">
              A few gentle habits keep glass bangles glossy, stones bright, and anti-tarnish
              cuffs looking newly unboxed for years.
            </p>
            <div className="relative aspect-[4/3] overflow-hidden border border-cocoa/10 mt-6">
              <Image
                src="/images/editorial-packaging.webp"
                alt="Blush keepsake jewelry box with ivory satin cushion protecting rose gold bangles"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7 divide-y divide-cocoa/14 border-y border-cocoa/14">
            {CARE_GUIDE.map((item) => (
              <div key={item.category} className="py-6 space-y-1.5">
                <h3 className="font-serif-display text-2xl text-cocoa">{item.category}</h3>
                <p className="text-sm sm:text-[15px] text-cocoa-muted leading-relaxed">
                  {item.tip}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* SECTION 7: Customer Quotes + Visit/Message CTA */}
      <section className="bg-blush-light py-20 border-t border-cocoa/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.slice(0, 2).map((t) => (
              <figure
                key={t.id}
                className="bg-ivory border border-cocoa/10 p-7 space-y-4"
              >
                <div className="flex gap-1 text-gold-dark" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="text-[15px] text-cocoa leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="text-xs tracking-[0.1em] uppercase text-cocoa-muted">
                  <strong className="text-cocoa font-medium">{t.customerName}</strong> — {t.city}
                </figcaption>
              </figure>
            ))}
          </div>

          <Reveal className="text-center max-w-xl mx-auto space-y-5">
            <h2 className="font-serif-display text-4xl text-cocoa">
              Let&apos;s Pick Your Perfect Stack
            </h2>
            <p className="text-sm text-cocoa-muted leading-relaxed">
              Reach out anytime from anywhere in India — we are happy to help with custom shades,
              bulk orders, and sizing advice.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/support"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-rose-dark text-ivory text-[12px] tracking-[0.12em] uppercase hover:bg-rose-deep transition-colors"
              >
                <span>Contact Support</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <a
                href={buildDirectWhatsAppUrl(`Hello ${BRAND.name}! I just read your story and would love to order.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-cocoa/28 text-cocoa text-[12px] tracking-[0.12em] uppercase hover:border-rose-dark transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
