'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import type { Collection, Product } from '@/lib/types';
import { BRAND, buildDirectWhatsAppUrl, formatInr } from '@/lib/constants';
import { BANGLE_EASE, Reveal } from '@/components/motion/BangleMotion';
import ProductQuickView from './ProductQuickView';

interface HomeShowcaseProps {
  collections: Collection[];
  products: Product[];
}

export default function HomeShowcase({ collections, products }: HomeShowcaseProps) {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const tabs = useMemo(
    () => [
      { slug: 'all', label: 'All Picks' },
      ...collections.slice(0, 4).map((c) => ({
        slug: c.slug,
        label: c.name.replace(' Collections', '').replace('Customized ', ''),
      })),
    ],
    [collections]
  );

  const visibleProducts = useMemo(() => {
    if (activeTab === 'all') {
      return products.filter((p) => p.isFeatured).slice(0, 6);
    }
    return products.filter((p) => p.collectionSlug === activeTab).slice(0, 6);
  }, [activeTab, products]);

  return (
    <>
      <section className="bg-ivory py-20 lg:py-28 border-t border-cocoa/10" aria-labelledby="arrivals-heading">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Sticky Editorial Heading on Left (Aurelle-inspired) */}
            <Reveal className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
              <p className="text-[11px] tracking-[0.2em] uppercase text-rose-dark font-medium">
                New Arrivals
              </p>
              <h2
                id="arrivals-heading"
                className="font-serif-display text-4xl sm:text-5xl leading-[1.08] text-cocoa"
              >
                Shop From Our Signature Pieces
              </h2>
              <p className="text-[15px] text-cocoa-muted leading-relaxed">
                Everyday minimalist shine and festive saree-matched stacks — tap any piece to
                choose your size and order straight on WhatsApp.
              </p>
              <div className="pt-2">
                <Link
                  href="/collections"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-cocoa/28 text-cocoa text-[12px] tracking-[0.12em] uppercase hover:border-rose-dark hover:bg-blush-light transition-colors"
                >
                  <span>View All Designs</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            {/* Right: Filter Tabs & Product Showcase */}
            <div className="lg:col-span-8 space-y-8">
              <div
                className="flex items-center gap-6 overflow-x-auto no-scrollbar border-b border-cocoa/12 pb-3"
                role="tablist"
                aria-label="Filter signature bangles by collection"
              >
                {tabs.map((tab) => {
                  const active = activeTab === tab.slug;
                  return (
                    <button
                      key={tab.slug}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tab.slug)}
                      className={`relative shrink-0 pb-1 text-[13px] tracking-[0.06em] whitespace-nowrap transition-colors ${
                        active ? 'text-rose-dark font-medium' : 'text-cocoa-muted hover:text-cocoa'
                      }`}
                    >
                      {tab.label}
                      {active && (
                        <motion.span
                          layoutId="arrivals-tab-line"
                          className="absolute left-0 right-0 -bottom-[13px] h-[2px] bg-rose-dark"
                          transition={{ duration: 0.35, ease: BANGLE_EASE }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: BANGLE_EASE }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10"
                >
                  {visibleProducts.map((product) => (
                    <article key={product.id} className="group flex flex-col">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="relative aspect-[3/4] w-full overflow-hidden bg-blush-light border border-cocoa/8 text-left focus-visible:outline-rose-dark"
                        aria-label={`Quick view ${product.name}`}
                      >
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                        />
                        {product.customizable && (
                          <span className="absolute top-3 left-3 bg-ivory/95 text-cocoa text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 border border-cocoa/10">
                            Custom Shade
                          </span>
                        )}
                      </button>

                      <div className="pt-4 flex flex-col flex-1 justify-between gap-2.5 text-center">
                        <div>
                          <p className="text-[11px] tracking-[0.12em] uppercase text-cocoa-muted">
                            {product.collectionName.replace(' Collections', '')}
                          </p>
                          <button
                            type="button"
                            onClick={() => setSelectedProduct(product)}
                            className="font-serif-display text-[22px] leading-snug text-cocoa hover:text-rose-dark transition-colors mt-0.5"
                          >
                            {product.name}
                          </button>
                          <p className="text-sm text-cocoa mt-1">
                            {formatInr(product.priceInr)}
                            {product.compareAtPriceInr && (
                              <span className="text-xs text-cocoa-muted line-through ml-2">
                                {formatInr(product.compareAtPriceInr)}
                              </span>
                            )}
                          </p>
                        </div>

                        <div className="flex items-center justify-center gap-4 pt-1">
                          <button
                            type="button"
                            onClick={() => setSelectedProduct(product)}
                            className="editorial-link text-[11px] tracking-[0.14em] uppercase text-cocoa hover:text-rose-dark"
                          >
                            Quick View
                          </button>
                          <span className="text-cocoa/25" aria-hidden="true">|</span>
                          <a
                            href={buildDirectWhatsAppUrl(
                              `Hello ${BRAND.name}! I would like to order "${product.name}" (${formatInr(product.priceInr)}).`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-link text-[11px] tracking-[0.14em] uppercase text-rose-dark hover:text-rose-deep"
                          >
                            <MessageCircle className="w-3 h-3" aria-hidden="true" />
                            <span>Order</span>
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <ProductQuickView product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </>
  );
}
