import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronDown,
  Instagram,
  MessageCircle,
  PackageCheck,
  Palette,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react';
import { getCollections, getFaqs, getProducts, getTestimonials } from '@/lib/api';
import { BRAND, buildDirectWhatsAppUrl, formatInr } from '@/lib/constants';
import { BangleArcDivider, Reveal, StaggerGrid, StaggerItem } from '@/components/motion/BangleMotion';
import HomeShowcase from '@/components/sections/HomeShowcase';
import FaqAccordion from '@/components/sections/FaqAccordion';

const INSTAGRAM_GALLERY = [
  { src: '/images/col-glass.webp', alt: 'Blush pink and pearl glass bangles stacked delicately' },
  { src: '/images/col-stone.webp', alt: 'Rose gold stone-studded bridal kadas' },
  { src: '/images/col-raindrop.webp', alt: 'Frosted rain drop shimmer glass bangles' },
  { src: '/images/col-heart.webp', alt: 'Minimal rose gold heart hinged bangles' },
  { src: '/images/col-valaikappu.webp', alt: 'Customized emerald and rani pink valaikappu bangles' },
  { src: '/images/editorial-packaging.webp', alt: 'Blissful Bangles blush pink keepsake box unboxing' },
];

export default async function HomePage() {
  const [collections, products, faqs, testimonials] = await Promise.all([
    getCollections(),
    getProducts(),
    getFaqs(),
    getTestimonials(),
  ]);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* SECTION 1: Editorial Split Hero (blush studio photography + crisp serif typography on calm right canvas) */}
      <section className="relative bg-blush overflow-hidden border-b border-cocoa/10">
        <div className="relative max-w-[1600px] mx-auto min-h-[600px] lg:min-h-[680px] flex items-center">
          {/* Background Campaign Photography (desktop right/left balanced) */}
          <div className="absolute inset-0">
            <Image
              src="/images/hero-bangles.webp"
              alt="South Indian woman wearing stacked blush pink, wine, pearl and gold glass bangles from Blissful Bangles"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[22%_20%] sm:object-[25%_center]"
            />
            {/* Gentle directional veil solely for crisp cocoa text readability on mobile & right panel */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-blush/95 via-blush/72 to-blush/20 md:bg-gradient-to-l md:from-blush/92 md:via-blush/72 md:to-transparent"
              aria-hidden="true"
            />
          </div>

          {/* Right-Aligned Editorial Copy (leaves portrait & bangle stacks completely clear on left) */}
          <div className="relative z-10 w-full px-5 sm:px-8 lg:px-16 py-24 md:py-20 flex justify-end">
            <div className="max-w-xl w-full space-y-6 md:pl-8 text-left">
              <p className="text-[11px] sm:text-xs tracking-[0.22em] uppercase text-rose-dark font-medium">
                Krishnagiri&apos;s Online Bangle Boutique
              </p>
              <h1 className="font-serif-display text-5xl sm:text-6xl lg:text-[68px] leading-[1.03] tracking-[-0.01em] text-cocoa">
                Bangles That Tell Your Story
              </h1>
              <p className="text-[15px] sm:text-base text-cocoa leading-relaxed max-w-md">
                Thoughtfully curated glass bangles, stone sets, rain drop shimmers, heart cuffs,
                anti-tarnish staples, and customized valaikappu stacks — delivered safely across India.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/collections"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-rose-dark text-ivory text-[12px] tracking-[0.14em] uppercase hover:bg-rose-deep transition-colors"
                >
                  <span>Explore Collections</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/support"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-cocoa/35 bg-ivory/75 text-cocoa text-[12px] tracking-[0.14em] uppercase hover:border-rose-dark hover:bg-ivory transition-colors"
                >
                  <span>Custom Orders</span>
                </Link>
              </div>

              <a
                href="#our-collections"
                className="inline-flex items-center gap-2 pt-4 text-[11px] tracking-[0.18em] uppercase text-cocoa-muted hover:text-cocoa transition-colors"
              >
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Scroll to Discover</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Quiet Brand Promise Strip */}
      <section className="bg-ivory border-b border-cocoa/10" aria-label="Our store promises">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="flex items-start gap-3">
              <Truck className="w-5 h-5 text-rose-dark shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-cocoa">Pan-India Delivery</p>
                <p className="text-xs text-cocoa-muted mt-0.5">Dispatched safely from Krishnagiri</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Palette className="w-5 h-5 text-rose-dark shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-cocoa">Saree-Matched Sets</p>
                <p className="text-xs text-cocoa-muted mt-0.5">Custom valaikappu &amp; bridal stacks</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-rose-dark shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-cocoa">Anti-Tarnish Quality</p>
                <p className="text-xs text-cocoa-muted mt-0.5">Sweat-resistant everyday finish</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <PackageCheck className="w-5 h-5 text-rose-dark shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-cocoa">Affordable Luxury</p>
                <p className="text-xs text-cocoa-muted mt-0.5">Sets starting from just ₹149</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Our Collections Gallery (Aurelle horizontal editorial grid) */}
      <section id="our-collections" className="bg-ivory py-20 lg:py-28 scroll-mt-20" aria-labelledby="collections-heading">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <p className="text-[11px] tracking-[0.2em] uppercase text-rose-dark font-medium">
              Curated Categories
            </p>
            <h2
              id="collections-heading"
              className="font-serif-display text-4xl sm:text-5xl text-cocoa"
            >
              Our Collection
            </h2>
            <BangleArcDivider className="pt-1" />
            <p className="text-[15px] text-cocoa-muted leading-relaxed pt-1">
              Six signature styles thoughtfully chosen to move with you — from everyday office
              wear to joyful valaikappu ceremonies and wedding evenings.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-5 gap-y-10">
            {collections.map((collection) => (
              <StaggerItem key={collection.slug}>
                <Link
                  href={`/collections?category=${collection.slug}`}
                  className="group block text-center space-y-3.5"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-blush-light border border-cocoa/10">
                    <Image
                      src={collection.image}
                      alt={`${collection.name} — ${collection.shortDescription}`}
                      fill
                      sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 210px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-serif-display text-[21px] leading-snug text-cocoa group-hover:text-rose-dark transition-colors">
                      {collection.name.replace(' Collections', '').replace('Customized ', '')}
                    </h3>
                    <p className="text-[12px] text-cocoa-muted">
                      From {formatInr(collection.startingPrice)}
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 4: Interactive Signature New Arrivals Showcase */}
      <HomeShowcase collections={collections} products={products} />

      {/* SECTION 5: Asymmetric Editorial Feature — Bridal & Customized Valaikappu (Aurelle + Ewingold inspired) */}
      <section className="bg-blush-light py-20 lg:py-28 border-y border-cocoa/10" aria-labelledby="valaikappu-heading">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal className="lg:col-span-5 space-y-6">
              <p className="text-[11px] tracking-[0.2em] uppercase text-rose-dark font-medium">
                Signature Specialty
              </p>
              <h2
                id="valaikappu-heading"
                className="font-serif-display text-4xl sm:text-5xl leading-[1.08] text-cocoa"
              >
                Customized Valaikappu &amp; Bridal Stacks
              </h2>
              <p className="text-[15px] text-cocoa-muted leading-relaxed">
                Every baby shower and wedding saree carries its own palette. Send us a daylight
                photo of your saree on WhatsApp and we will hand-match glossy glass bangles,
                silk-thread wraps, pearl dividers, and stone accents — plus ribbon-tied return
                gift pouches for your guests.
              </p>
              <ul className="space-y-2.5 text-sm text-cocoa pt-1 border-t border-cocoa/12">
                <li className="pt-3 flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-dark shrink-0" aria-hidden="true" />
                  <span>Shade preview photos shared on WhatsApp before dispatch</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-dark shrink-0" aria-hidden="true" />
                  <span>Sizes 2.2 to 2.10 available for moms-to-be &amp; bulk guest orders</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-dark shrink-0" aria-hidden="true" />
                  <span>Cushioned multi-layer packing for safe pan-India arrival</span>
                </li>
              </ul>
              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link
                  href="/support?collection=Customized%20Valaikappu%20Bangles"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-rose-dark text-ivory text-[12px] tracking-[0.14em] uppercase hover:bg-rose-deep transition-colors"
                >
                  <span>Customize Your Set</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 items-end">
              <div className="relative aspect-[3/4] overflow-hidden border border-cocoa/10 bg-ivory">
                <Image
                  src="/images/col-valaikappu.webp"
                  alt="Traditional emerald green, rani pink, antique gold and pearl customized valaikappu bangles with fresh jasmine"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                  className="object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-ivory/95 px-4 py-3 border border-cocoa/10 text-center">
                  <p className="text-[10px] tracking-[0.16em] uppercase text-rose-dark">Made to Match</p>
                  <p className="font-serif-display text-xl text-cocoa">Valaikappu Collection</p>
                </div>
              </div>
              <div className="relative aspect-[3/4] overflow-hidden border border-cocoa/10 bg-ivory sm:mb-8">
                <Image
                  src="/images/editorial-bridal-hands.webp"
                  alt="Indian woman's wrists wearing blush pink stone bangles and pearl-edged glass bangles over ivory silk saree"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                  className="object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-ivory/95 px-4 py-3 border border-cocoa/10 text-center">
                  <p className="text-[10px] tracking-[0.16em] uppercase text-rose-dark">Festive Staples</p>
                  <p className="font-serif-display text-xl text-cocoa">Bridal &amp; Reception</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 6: Made With Love — How It Works (Ewingold-inspired airy split) */}
      <section className="bg-ivory py-20 lg:py-28" aria-labelledby="how-it-works-heading">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <p className="text-[11px] tracking-[0.2em] uppercase text-rose-dark font-medium">
              Made With Love
            </p>
            <h2
              id="how-it-works-heading"
              className="font-serif-display text-4xl sm:text-5xl text-cocoa"
            >
              Personal Ordering, Made Effortless
            </h2>
            <p className="text-[15px] text-cocoa-muted leading-relaxed">
              No confusing checkout portals — talk directly with our Krishnagiri team so every
              shade, size, and gift wrap is exactly how you pictured it.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden border border-cocoa/10 bg-blush-light">
                <Image
                  src="/images/editorial-craft.webp"
                  alt="Artisan bangle customization table with glass bangles, pearls, rose gold wire and sizing mandrel"
                  fill
                  sizes="(max-width: 1024px) 100vw, 620px"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 space-y-8">
              {[
                {
                  num: '01',
                  title: 'Choose a Style or Share Your Saree',
                  body: 'Pick from our glass, stone, rain drop, heart, or anti-tarnish collections — or send us a photo of your saree for custom shade pairing.',
                },
                {
                  num: '02',
                  title: 'Confirm Size & Stack Preview on WhatsApp',
                  body: 'Send your details through our Support page or direct WhatsApp. We confirm sizes (2.2–2.10), pricing, and share photos of your finished stack.',
                },
                {
                  num: '03',
                  title: 'Cushioned Packing & Pan-India Dispatch',
                  body: 'Every glass bangle is layered with protective cushioning inside rigid boxes and shipped across India from Indira Nagar, Krishnagiri.',
                },
              ].map((step) => (
                <div key={step.num} className="flex gap-6 border-b border-cocoa/12 pb-7 last:border-b-0 last:pb-0">
                  <span className="font-serif-display text-3xl text-gold-dark shrink-0 leading-none pt-1">
                    {step.num}
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-serif-display text-[26px] leading-snug text-cocoa">
                      {step.title}
                    </h3>
                    <p className="text-[14px] sm:text-[15px] text-cocoa-muted leading-relaxed">
                      {step.body}
                    </p>
                  </div>
                </div>
              ))}
              <Link
                href="/about"
                className="editorial-link text-[12px] tracking-[0.14em] uppercase text-rose-dark font-medium pt-1"
              >
                <span>Read Our Story</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 7: Customer Testimonials (Aurelle blush editorial quote section) */}
      <section className="bg-blush-light py-20 lg:py-24 border-y border-cocoa/10" aria-labelledby="reviews-heading">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-4 space-y-3">
              <span className="font-serif-display text-7xl leading-none text-rose select-none block -mb-5" aria-hidden="true">
                &ldquo;
              </span>
              <h2
                id="reviews-heading"
                className="font-serif-display text-4xl sm:text-[42px] leading-[1.1] text-cocoa"
              >
                What Our Customers Are Saying
              </h2>
              <p className="text-sm text-cocoa-muted leading-relaxed pt-1">
                Kind words from brides, moms-to-be, and everyday bangle lovers across Tamil Nadu and India.
              </p>
            </Reveal>

            <StaggerGrid className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {testimonials.map((t) => (
                <StaggerItem key={t.id}>
                  <figure className="h-full bg-ivory border border-cocoa/10 p-6 sm:p-7 flex flex-col justify-between gap-5">
                    <div className="space-y-3">
                      <div className="flex items-center gap-1 text-gold-dark" aria-label={`${t.rating} out of 5 stars`}>
                        {Array.from({ length: t.rating }).map((_, idx) => (
                          <Star key={idx} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        ))}
                      </div>
                      <blockquote className="text-[14px] sm:text-[15px] text-cocoa leading-relaxed">
                        &ldquo;{t.quote}&rdquo;
                      </blockquote>
                    </div>
                    <figcaption className="border-t border-cocoa/10 pt-3.5 flex items-center justify-between gap-2">
                      <div>
                        <p className="font-serif-display text-lg text-cocoa leading-none">
                          {t.customerName}
                        </p>
                        <p className="text-[11px] text-cocoa-muted mt-1">{t.city}</p>
                      </div>
                      <span className="text-[10px] tracking-[0.12em] uppercase text-rose-dark text-right">
                        {t.collectionBought}
                      </span>
                    </figcaption>
                  </figure>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* SECTION 8: Frequently Asked Questions */}
      <FaqAccordion items={faqs} backgroundClass="bg-ivory" />

      {/* SECTION 9: Follow Us on Instagram + Quiet WhatsApp Closing Band */}
      <section className="bg-ivory-soft pt-16 pb-20 border-t border-cocoa/10" aria-labelledby="insta-heading">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-[11px] tracking-[0.2em] uppercase text-rose-dark font-medium">
                Daily Drops &amp; Styling
              </p>
              <h2 id="insta-heading" className="font-serif-display text-4xl text-cocoa">
                Follow Us on Instagram
              </h2>
            </div>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link text-sm text-cocoa hover:text-rose-dark"
            >
              <Instagram className="w-4 h-4 text-rose-dark" aria-hidden="true" />
              <span>{BRAND.instagramHandle}</span>
            </a>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {INSTAGRAM_GALLERY.map((img, i) => (
              <a
                key={i}
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden bg-blush-light border border-cocoa/10"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 210px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                />
              </a>
            ))}
          </div>

          {/* Closing WhatsApp Strip */}
          <Reveal className="bg-ivory border border-cocoa/14 p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="space-y-1.5 max-w-xl">
              <h3 className="font-serif-display text-3xl text-cocoa">
                Ready to Curate Your Next Bangle Stack?
              </h3>
              <p className="text-sm text-cocoa-muted">
                Send us your saree shade, event date, or favourite design and we will get back promptly from Krishnagiri.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/support"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-rose-dark text-ivory text-[12px] tracking-[0.12em] uppercase hover:bg-rose-deep transition-colors"
              >
                <span>Message Form</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <a
                href={buildDirectWhatsAppUrl(`Hello ${BRAND.name}! I would like to place an order.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-cocoa/26 text-cocoa text-[12px] tracking-[0.12em] uppercase hover:border-rose-dark hover:text-rose-dark transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{BRAND.phoneDisplay}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
