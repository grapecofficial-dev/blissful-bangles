'use client';

import { useState } from 'react';
import { BANGLE_SIZES } from '@/lib/constants';
import { Reveal } from '@/components/motion/BangleMotion';

interface SizeGuideSectionProps {
  backgroundClass?: string;
}

export default function SizeGuideSection({ backgroundClass = 'bg-ivory' }: SizeGuideSectionProps) {
  const [selectedSize, setSelectedSize] = useState<string>('2.6');
  const activeRow = BANGLE_SIZES.find((s) => s.size === selectedSize) ?? BANGLE_SIZES[2];

  // Visual ring diameter scaled gently between 78px and 126px
  const ringMap: Record<string, number> = {
    '2.2': 82,
    '2.4': 94,
    '2.6': 106,
    '2.8': 118,
    '2.10': 130,
  };
  const ringPx = ringMap[activeRow.size] ?? 106;

  return (
    <section id="size-guide" className={`${backgroundClass} py-20 lg:py-24 scroll-mt-24`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-5 space-y-5">
            <p className="text-[11px] tracking-[0.2em] uppercase text-rose-dark font-medium">
              Sizing &amp; Fit
            </p>
            <h2 className="font-serif-display text-4xl sm:text-5xl leading-[1.08] text-cocoa">
              Find Your Perfect Bangle Size
            </h2>
            <p className="text-[15px] text-cocoa-muted leading-relaxed">
              Place a bangle you already wear comfortably on a flat surface and measure the
              inside edge-to-edge diameter with a ruler. For snug glass bangles, choose the next
              size up if you are between two measurements.
            </p>

            {/* Interactive Bangle Ring Preview */}
            <div className="pt-4 flex items-center gap-6">
              <div className="w-36 h-36 flex items-center justify-center shrink-0">
                <div
                  className="rounded-full border-[5px] border-rose transition-all duration-300 flex items-center justify-center bg-blush-light/60"
                  style={{ width: `${ringPx}px`, height: `${ringPx}px` }}
                  aria-label={`Size ${activeRow.size} visual diameter`}
                >
                  <span className="font-serif-display text-xl text-cocoa">{activeRow.innerDiameterCm}</span>
                </div>
              </div>
              <div className="space-y-1">
                <p className="font-serif-display text-3xl text-cocoa">Size {activeRow.size}</p>
                <p className="text-sm text-rose-dark font-medium">
                  {activeRow.innerDiameterInches} / {activeRow.innerDiameterCm}
                </p>
                <p className="text-xs text-cocoa-muted">{activeRow.fitNote}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="border border-cocoa/14 bg-ivory overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-cocoa/14 bg-blush-light text-[11px] uppercase tracking-[0.14em] text-cocoa">
                    <th className="py-3.5 px-4 sm:px-6 font-medium">Indian Size</th>
                    <th className="py-3.5 px-4 sm:px-6 font-medium">Inner Diameter (in)</th>
                    <th className="py-3.5 px-4 sm:px-6 font-medium">Inner Diameter (cm)</th>
                    <th className="py-3.5 px-4 sm:px-6 font-medium hidden sm:table-cell">Best Fit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cocoa/10 text-sm">
                  {BANGLE_SIZES.map((row) => {
                    const active = row.size === selectedSize;
                    return (
                      <tr
                        key={row.size}
                        onClick={() => setSelectedSize(row.size)}
                        className={`cursor-pointer transition-colors ${
                          active ? 'bg-blush/55 text-cocoa font-medium' : 'hover:bg-blush-light/60 text-cocoa-muted'
                        }`}
                      >
                        <td className="py-3.5 px-4 sm:px-6 font-serif-display text-lg text-cocoa">
                          {row.size}
                        </td>
                        <td className="py-3.5 px-4 sm:px-6">{row.innerDiameterInches}</td>
                        <td className="py-3.5 px-4 sm:px-6">{row.innerDiameterCm}</td>
                        <td className="py-3.5 px-4 sm:px-6 hidden sm:table-cell text-xs">
                          {row.fitNote}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-cocoa-muted mt-3">
              Still unsure? Tap any row above or send a quick ruler photo on WhatsApp and we will confirm your exact fit before dispatch.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
