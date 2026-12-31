'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, MessageCircle, X } from 'lucide-react';
import type { Product } from '@/lib/types';
import { BRAND, buildDirectWhatsAppUrl, formatInr } from '@/lib/constants';
import { BANGLE_EASE } from '@/components/motion/BangleMotion';

interface ProductQuickViewProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductQuickView({ product, onClose }: ProductQuickViewProps) {
  const [selectedSize, setSelectedSize] = useState<string>('2.6');
  const [selectedColor, setSelectedColor] = useState<string>('');

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes.includes('2.6') ? '2.6' : product.sizes[0] ?? '2.6');
      setSelectedColor(product.colors[0] ?? '');
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [product, onClose]);

  const orderUrl = product
    ? buildDirectWhatsAppUrl(
        `Hello ${BRAND.name}!\n\nI would like to order:\nProduct: ${product.name}\nCollection: ${product.collectionName}\nPrice: ${formatInr(product.priceInr)}\nSize: ${selectedSize}\nShade: ${selectedColor}\n\nPlease confirm availability and delivery details.`
      )
    : '#';

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quickview-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-cocoa/45"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: BANGLE_EASE }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-ivory border border-cocoa/14 grid grid-cols-1 md:grid-cols-2 shadow-[0_24px_60px_rgba(73,50,56,0.18)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product preview"
              className="absolute right-4 top-4 z-10 w-9 h-9 rounded-full bg-ivory/90 border border-cocoa/16 flex items-center justify-center text-cocoa hover:bg-blush transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative aspect-[3/4] md:aspect-auto md:min-h-[460px] bg-blush-light overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 450px"
                className="object-cover"
              />
            </div>

            <div className="p-6 sm:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="space-y-1">
                  <p className="text-[11px] tracking-[0.18em] uppercase text-rose-dark font-medium">
                    {product.collectionName}
                  </p>
                  <h2 id="quickview-title" className="font-serif-display text-3xl sm:text-4xl leading-tight text-cocoa">
                    {product.name}
                  </h2>
                </div>

                <div className="flex items-baseline gap-3">
                  <span className="text-xl font-medium text-cocoa">{formatInr(product.priceInr)}</span>
                  {product.compareAtPriceInr && (
                    <span className="text-sm text-cocoa-muted line-through">
                      {formatInr(product.compareAtPriceInr)}
                    </span>
                  )}
                  <span className="text-[11px] tracking-[0.12em] uppercase text-rose-dark ml-auto">
                    {product.inStock ? 'Ready to Ship' : 'Made to Order'}
                  </span>
                </div>

                <p className="text-sm text-cocoa-muted leading-relaxed">{product.description}</p>

                <dl className="grid grid-cols-2 gap-3 pt-2 border-t border-cocoa/12 text-xs">
                  <div>
                    <dt className="uppercase tracking-[0.12em] text-cocoa-muted">Material</dt>
                    <dd className="text-cocoa mt-0.5">{product.material}</dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-[0.12em] text-cocoa-muted">Finish</dt>
                    <dd className="text-cocoa mt-0.5">{product.finish}</dd>
                  </div>
                </dl>

                {/* Sizes */}
                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="uppercase tracking-[0.12em] text-cocoa font-medium">Select Size</span>
                    <Link
                      href="/support#size-guide"
                      onClick={onClose}
                      className="text-rose-dark underline underline-offset-4"
                    >
                      Size Guide
                    </Link>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => {
                      const active = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`px-3.5 py-1.5 rounded-full text-xs border transition-colors ${
                            active
                              ? 'bg-cocoa text-ivory border-cocoa'
                              : 'bg-transparent text-cocoa border-cocoa/22 hover:border-rose-dark'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Colors */}
                {product.colors.length > 0 && (
                  <div className="space-y-2">
                    <span className="uppercase tracking-[0.12em] text-cocoa text-xs font-medium block">
                      Preferred Shade
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {product.colors.map((color) => {
                        const active = selectedColor === color;
                        return (
                          <button
                            key={color}
                            type="button"
                            onClick={() => setSelectedColor(color)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs border transition-colors ${
                              active
                                ? 'bg-blush border-rose-dark text-cocoa font-medium'
                                : 'bg-transparent border-cocoa/20 text-cocoa-muted hover:border-rose-dark'
                            }`}
                          >
                            {active && <Check className="w-3 h-3 text-rose-dark" />}
                            <span>{color}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-2.5 pt-2">
                <a
                  href={orderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-rose-dark text-ivory text-[12px] tracking-[0.12em] uppercase hover:bg-rose-deep transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Order on WhatsApp</span>
                </a>
                {product.customizable && (
                  <Link
                    href={`/support?collection=${encodeURIComponent(product.collectionName)}&size=${encodeURIComponent(selectedSize)}`}
                    onClick={onClose}
                    className="w-full inline-flex items-center justify-center px-6 py-3 rounded-full border border-cocoa/24 text-cocoa text-[12px] tracking-[0.12em] uppercase hover:border-rose-dark hover:text-rose-dark transition-colors"
                  >
                    Customize Saree Match
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
