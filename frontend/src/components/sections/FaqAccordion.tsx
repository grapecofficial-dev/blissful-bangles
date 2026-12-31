'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import type { FaqItem } from '@/lib/types';
import { BANGLE_EASE, Reveal } from '@/components/motion/BangleMotion';

interface FaqAccordionProps {
  items: FaqItem[];
  heading?: string;
  subheading?: string;
  backgroundClass?: string;
}

export default function FaqAccordion({
  items,
  heading = 'Frequently Asked Questions',
  subheading = 'Quick answers about sizing, custom valaikappu sets, safe glass-bangle packaging, and pan-India delivery.',
  backgroundClass = 'bg-ivory',
}: FaqAccordionProps) {
  const [openId, setOpenId] = useState<number | null>(items[0]?.id ?? null);

  return (
    <section className={`${backgroundClass} py-20 lg:py-26`} aria-labelledby="faq-heading">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <Reveal className="lg:col-span-4 space-y-4">
            <p className="text-[11px] tracking-[0.2em] uppercase text-rose-dark font-medium">
              Need to Know
            </p>
            <h2
              id="faq-heading"
              className="font-serif-display text-4xl sm:text-5xl leading-[1.08] text-cocoa"
            >
              {heading}
            </h2>
            <p className="text-sm sm:text-[15px] text-cocoa-muted leading-relaxed pt-1">
              {subheading}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-8">
            <div className="divide-y divide-cocoa/14 border-y border-cocoa/14">
              {items.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left group"
                    >
                      <span className="font-serif-display text-[22px] sm:text-[25px] leading-snug text-cocoa group-hover:text-rose-dark transition-colors">
                        {item.question}
                      </span>
                      <span className="w-8 h-8 rounded-full border border-cocoa/18 flex items-center justify-center shrink-0 text-cocoa group-hover:border-rose-dark group-hover:text-rose-dark transition-colors">
                        {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: BANGLE_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-8 text-[15px] text-cocoa-muted leading-relaxed">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
