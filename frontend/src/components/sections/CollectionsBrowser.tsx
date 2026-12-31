'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Search, SlidersHorizontal, X } from 'lucide-react';
import type { Collection, Product } from '@/lib/types';
import { BRAND, buildDirectWhatsAppUrl, formatInr } from '@/lib/constants';
import { BANGLE_EASE } from '@/components/motion/BangleMotion';
import ProductQuickView from './ProductQuickView';

interface CollectionsBrowserProps {
  collections: Collection[];
  initialProducts: Product[];
}

export default function CollectionsBrowser({
  collections,
  initialProducts,
}: CollectionsBrowserProps) {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';

  const [activeCategory, setActiveCategory] = useState<string>(initialCat);
  const [search, setSearch] = useState<string>('');
  const [sort, setSort] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && collections.some((c) => c.slug === paramCat)) {
      setActiveCategory(paramCat);
    }
  }, [searchParams, collections]);

  const filteredProducts = useMemo(() => {
    let list = [...initialProducts];
    if (activeCategory !== 'all') {
      list = list.filter((p) => p.collectionSlug === activeCategory);
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.collectionName.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q)
      );
    }
    if (sort === 'price-asc') list.sort((a, b) => a.priceInr - b.priceInr);
    if (sort === 'price-desc') list.sort((a, b) => b.priceInr - a.priceInr);
    if (sort === 'featured') list.sort((a, b) => a.displayOrder - b.displayOrder);
    return list;
  }, [activeCategory, initialProducts, search, sort]);

  const activeCollection = collections.find((c) => c.slug === activeCategory);

  return (
    <>
      <section className="bg-ivory py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          {/* Controls Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 border-b border-cocoa/14 pb-6">
            {/* Category Pills */}
            <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className={`shrink-0 px-4 py-2 rounded-full text-xs tracking-[0.08em] uppercase border transition-colors ${
                  activeCategory === 'all'
                    ? 'bg-cocoa text-ivory border-cocoa'
                    : 'bg-transparent text-cocoa border-cocoa/20 hover:border-rose-dark'
                }`}
              >
                All ({initialProducts.length})
              </button>
              {collections.map((c) => {
                const active = activeCategory === c.slug;
                return (
                  <button
                    key={c.slug}
                    type="button"
                    onClick={() => setActiveCategory(c.slug)}
                    className={`shrink-0 px-4 py-2 rounded-full text-xs tracking-[0.08em] uppercase border transition-colors ${
                      active
                        ? 'bg-rose-dark text-ivory border-rose-dark'
                        : 'bg-transparent text-cocoa border-cocoa/20 hover:border-rose-dark'
                    }`}
                  >
                    {c.name.replace(' Collections', '').replace('Customized ', '')}
                  </button>
                );
              })}
            </div>

            {/* Search & Sort */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <div className="relative">
                <Search className="w-4 h-4 text-cocoa-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <label htmlFor="catalog-search" className="sr-only">
                  Search bangles
                </label>
                <input
                  id="catalog-search"
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search glass, zircon, heart..."
                  className="w-full sm:w-56 pl-10 pr-8 py-2 rounded-full border border-cocoa/20 bg-ivory text-sm text-cocoa placeholder:text-cocoa-muted/75 focus:outline-none focus:border-rose-dark"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-cocoa-muted hover:text-cocoa"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="relative flex items-center">
                <SlidersHorizontal className="w-3.5 h-3.5 text-cocoa-muted absolute left-3.5 pointer-events-none" />
                <label htmlFor="catalog-sort" className="sr-only">
                  Sort bangles
                </label>
                <select
                  id="catalog-sort"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as typeof sort)}
                  className="w-full sm:w-auto pl-9 pr-8 py-2 rounded-full border border-cocoa/20 bg-ivory text-sm text-cocoa focus:outline-none focus:border-rose-dark cursor-pointer"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Active Collection Editorial Caption */}
          {activeCollection && (
            <div className="bg-blush-light border border-cocoa/10 px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1 max-w-2xl">
                <p className="text-[11px] tracking-[0.16em] uppercase text-rose-dark font-medium">
                  {activeCollection.highlightTag}
                </p>
                <h2 className="font-serif-display text-3xl text-cocoa">{activeCollection.name}</h2>
                <p className="text-sm text-cocoa-muted leading-relaxed">
                  {activeCollection.description}
                </p>
              </div>
              <span className="text-xs tracking-[0.12em] uppercase text-cocoa shrink-0">
                Starting {formatInr(activeCollection.startingPrice)}
              </span>
            </div>
          )}

          {/* Product Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCategory}-${sort}-${search}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: BANGLE_EASE }}
            >
              {filteredProducts.length === 0 ? (
                <div className="text-center py-20 border border-dashed border-cocoa/20 space-y-4">
                  <p className="font-serif-display text-3xl text-cocoa">No matching bangles found</p>
                  <p className="text-sm text-cocoa-muted">
                    Try clearing your search filter or ask us on WhatsApp for custom shades.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory('all');
                      setSearch('');
                    }}
                    className="px-6 py-2.5 rounded-full border border-cocoa/25 text-xs tracking-[0.12em] uppercase text-cocoa hover:border-rose-dark"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
                  {filteredProducts.map((product) => (
                    <article key={product.id} className="group flex flex-col">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="relative aspect-[3/4] w-full overflow-hidden bg-blush-light border border-cocoa/10 text-left"
                        aria-label={`View details for ${product.name}`}
                      >
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                        />
                        {product.customizable && (
                          <span className="absolute top-3 left-3 bg-ivory/95 text-cocoa text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 border border-cocoa/10">
                            Customizable
                          </span>
                        )}
                      </button>

                      <div className="pt-4 flex flex-col flex-1 justify-between gap-3">
                        <div className="space-y-1">
                          <p className="text-[11px] tracking-[0.12em] uppercase text-cocoa-muted">
                            {product.collectionName.replace(' Collections', '')}
                          </p>
                          <button
                            type="button"
                            onClick={() => setSelectedProduct(product)}
                            className="font-serif-display text-[23px] leading-snug text-cocoa hover:text-rose-dark transition-colors text-left"
                          >
                            {product.name}
                          </button>
                          <p className="text-xs text-cocoa-muted line-clamp-2">
                            {product.shortDescription}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-2.5 border-t border-cocoa/10">
                          <div className="flex items-baseline gap-2">
                            <span className="text-sm font-medium text-cocoa">
                              {formatInr(product.priceInr)}
                            </span>
                            {product.compareAtPriceInr && (
                              <span className="text-xs text-cocoa-muted line-through">
                                {formatInr(product.compareAtPriceInr)}
                              </span>
                            )}
                          </div>
                          <a
                            href={buildDirectWhatsAppUrl(
                              `Hello ${BRAND.name}! I would like to order "${product.name}" (${formatInr(product.priceInr)}).`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.12em] uppercase text-rose-dark hover:text-rose-deep font-medium"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>Order</span>
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <ProductQuickView product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </>
  );
}
