import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BangleArcDivider } from '@/components/motion/BangleMotion';

export default function NotFound() {
  return (
    <section className="bg-ivory py-28 lg:py-36 px-5 sm:px-8 text-center">
      <div className="max-w-xl mx-auto space-y-5">
        <p className="text-[11px] tracking-[0.22em] uppercase text-rose-dark font-medium">
          Page Not Found
        </p>
        <h1 className="font-serif-display text-6xl sm:text-7xl text-cocoa leading-none">
          404
        </h1>
        <BangleArcDivider />
        <p className="text-[15px] text-cocoa-muted leading-relaxed">
          The page you are looking for may have moved. Explore our glass, stone, rain drop,
          heart, anti-tarnish, and custom valaikappu bangle collections instead.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-rose-dark text-ivory text-[12px] tracking-[0.14em] uppercase hover:bg-rose-deep transition-colors"
          >
            <span>Back to Home</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-cocoa/30 text-cocoa text-[12px] tracking-[0.14em] uppercase hover:border-rose-dark transition-colors"
          >
            <span>Explore Collections</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
