'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const BANGLE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Subtle editorial scroll reveal inspired by the calm poise of fine jewelry photography.
 */
export function Reveal({ children, className = '', delay = 0, y = 18 }: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: BANGLE_EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Draws a minimal fine hairline bangle arc divider when scrolled into view.
 */
export function BangleArcDivider({ className = '' }: { className?: string }) {
  const prefersReduced = useReducedMotion();
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <motion.span
        className="h-px w-12 bg-gold/80 origin-right"
        initial={prefersReduced ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: BANGLE_EASE }}
      />
      <motion.svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        className="text-gold-dark"
        initial={prefersReduced ? false : { rotate: -35, opacity: 0 }}
        whileInView={{ rotate: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.75, ease: BANGLE_EASE }}
      >
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="12" cy="12" r="5.5" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.55" />
      </motion.svg>
      <motion.span
        className="h-px w-12 bg-gold/80 origin-left"
        initial={prefersReduced ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: BANGLE_EASE }}
      />
    </div>
  );
}

export function StaggerGrid({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.08,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: BANGLE_EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
