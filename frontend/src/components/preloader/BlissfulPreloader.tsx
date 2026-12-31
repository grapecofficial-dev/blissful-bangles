'use client';

import { useEffect, useRef, useState } from 'react';
import { EXIT_AT, FADE, drawFrame, layout, messageAt } from './drawPreloader';

type Props = {
  logoSrc?: string;
  /** Show only once per browser tab session. */
  once?: boolean;
};

const SEEN = 'bb-preloader-seen';

export default function BlissfulPreloader({ logoSrc = '/images/blissful-logo-preloader.webp', once = false }: Props) {
  const [phase, setPhase] = useState<'playing' | 'leaving' | 'done'>('playing');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const skipRef = useRef<() => void>(() => {});

  useEffect(() => {
    try {
      if (once && sessionStorage.getItem(SEEN)) { setPhase('done'); return; }
    } catch { /* storage blocked: just play */ }

    const root = document.documentElement;
    const oldOverflow = root.style.overflow;
    const oldGutter = root.style.scrollbarGutter;
    root.style.scrollbarGutter = 'stable';
    root.style.overflow = 'hidden';
    const unlock = () => { root.style.overflow = oldOverflow; root.style.scrollbarGutter = oldGutter; };

    let raf = 0;
    let timer = 0;
    let over = false;
    const leave = () => {
      if (over) return;
      over = true;
      clearTimeout(timer);
      unlock();
      setPhase('leaving');
      timer = window.setTimeout(() => {
        cancelAnimationFrame(raf);
        if (once) { try { sessionStorage.setItem(SEEN, '1'); } catch { /* ignore */ } }
        setPhase('done');
      }, FADE * 1000);
    };
    skipRef.current = leave;

    const render = (t: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      const text = textRef.current;
      if (!canvas || !ctx || !text) return;
      const { clientWidth: w, clientHeight: h } = canvas;
      if (w === 0 || h === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame(ctx, w, h, t, logo);
      const { cy, R } = layout(w, h);
      const message = messageAt(t);
      text.style.top = `${cy + R + Math.max(24, R * 0.22)}px`;
      text.style.opacity = String(message.opacity);
      if (text.textContent !== message.text) text.textContent = message.text;
    };

    const logo = new Image();
    // If the logo cannot load, open the website instead of waiting.
    timer = window.setTimeout(leave, 2500);
    logo.onerror = leave;
    logo.onload = () => {
      if (over) return;
      clearTimeout(timer);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        render(EXIT_AT);
        timer = window.setTimeout(leave, 900);
        return;
      }
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.max(0, (now - start) / 1000);
        render(t);
        if (t >= EXIT_AT) { leave(); return; }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    logo.src = logoSrc;

    return () => {
      over = true;
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      logo.onload = logo.onerror = null;
      unlock();
    };
  }, [logoSrc, once]);

  if (phase === 'done') return null;

  return (
    <div className={phase === 'leaving' ? 'bb-pre bb-leave' : 'bb-pre'} role="status" aria-label="Loading Blissful Bangles">
      <style>{`
        .bb-pre{position:fixed;inset:0;z-index:2147483647;overflow:hidden;
          background:radial-gradient(ellipse at 50% 38%,#faf7ff 0%,#e6ddf5 58%,#d5c6ee 100%);
          transition:opacity ${FADE}s ease;animation:bb-failsafe 0s linear 9s forwards}
        .bb-pre canvas{position:absolute;inset:0;width:100%;height:100%;transition:transform ${FADE}s ease}
        .bb-pre p{position:absolute;left:16px;right:16px;margin:0;text-align:center;color:#423454;
          font:400 17px/1.4 Georgia,'Times New Roman',serif;letter-spacing:.04em}
        .bb-pre button{position:absolute;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));
          padding:10px 14px;border:0;background:none;color:#423454;font:14px system-ui,sans-serif;cursor:pointer;text-decoration:underline}
        .bb-leave{opacity:0;pointer-events:none}
        .bb-leave canvas{transform:scale(1.05)}
        @keyframes bb-failsafe{to{visibility:hidden}}
      `}</style>
      <canvas ref={canvasRef} aria-hidden="true" />
      <p ref={textRef} />
      <button type="button" onClick={() => skipRef.current()}>Skip</button>
    </div>
  );
}
