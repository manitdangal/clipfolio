'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, animate, useReducedMotion } from 'motion/react';
import Lenis from 'lenis';
import type { ClipItem } from '@/data/clips';

export const EASE = [0.16, 1, 0.3, 1] as const;

/* ---------------- Smooth scroll ---------------- */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let id = 0;
    const raf = (t: number) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    // anchor links glide instead of jumping
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const hash = a.getAttribute('href')!;
      if (hash === '#') { e.preventDefault(); lenis.scrollTo(0); return; }
      const el = document.querySelector(hash);
      if (el) { e.preventDefault(); lenis.scrollTo(el as HTMLElement, { offset: -70 }); }
    };
    document.addEventListener('click', onClick);
    return () => { cancelAnimationFrame(id); document.removeEventListener('click', onClick); lenis.destroy(); };
  }, []);
  return null;
}

/* ---------------- Custom cursor ---------------- */
export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });
  const [label, setLabel] = useState<string | null>(null);
  const [down, setDown] = useState(false);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      x.set(e.clientX); y.set(e.clientY);
      const t = (e.target as HTMLElement)?.closest?.('[data-cursor]') as HTMLElement | null;
      setLabel(t ? t.dataset.cursor || '' : null);
    };
    const d = () => setDown(true);
    const u = () => setDown(false);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerdown', d);
    window.addEventListener('pointerup', u);
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerdown', d); window.removeEventListener('pointerup', u); };
  }, [x, y]);

  const big = label !== null;
  return (
    <motion.div className="cursor" style={{ x: sx, y: sy }} aria-hidden>
      <motion.div
        animate={{ width: big ? 84 : 12, height: big ? 84 : 12, scale: down ? 0.8 : 1, backgroundColor: big ? 'rgba(212,255,0,1)' : 'rgba(255,255,255,1)' }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        style={{ translateX: '-50%', translateY: '-50%', borderRadius: '50%', display: 'grid', placeItems: 'center', mixBlendMode: big ? 'normal' : 'difference' }}
      >
        {big && label && (
          <span style={{ color: '#060608', fontWeight: 800, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</span>
        )}
      </motion.div>
    </motion.div>
  );
}

/* ---------------- Word-by-word reveal ---------------- */
export function RevealWords({ text, className, style, delay = 0, as = 'span' }: { text: string; className?: string; style?: React.CSSProperties; delay?: number; as?: 'span' | 'h2' | 'h3' | 'p' }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const Tag = motion[as] as typeof motion.span;
  const words = text.split(' ');
  return (
    <Tag ref={ref as never} className={className} style={style} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingBottom: '0.08em', marginBottom: '-0.08em' }}>
          <motion.span
            style={{ display: 'inline-block', willChange: 'transform' }}
            initial={{ y: '110%', rotate: 6 }}
            animate={inView ? { y: '0%', rotate: 0 } : undefined}
            transition={{ duration: 0.9, ease: EASE, delay: delay + i * 0.045 }}
          >
            {w.startsWith('*') ? <span className="accent">{w.replace(/\*/g, '')}</span> : w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/* ---------------- Fade-up block ---------------- */
export function FadeUp({ children, delay = 0, y = 40, style, className }: { children: React.ReactNode; delay?: number; y?: number; style?: React.CSSProperties; className?: string }) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/* ---------------- Magnetic hover ---------------- */
export function Magnetic({ children, strength = 0.35 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 250, damping: 18 });
  const y = useSpring(0, { stiffness: 250, damping: 18 });
  return (
    <motion.div
      ref={ref}
      style={{ x, y, display: 'inline-block' }}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.div>
  );
}

/* ---------------- Count up ---------------- */
export function CountUp({ to, decimals = 0, prefix = '', suffix = '', duration = 2 }: { to: number; decimals?: number; prefix?: string; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!inView || !ref.current) return;
    const el = ref.current;
    if (reduce) { el.textContent = prefix + to.toFixed(decimals) + suffix; return; }
    const c = animate(0, to, { duration, ease: EASE, onUpdate: (v) => { el.textContent = prefix + v.toFixed(decimals) + suffix; } });
    return () => c.stop();
  }, [inView, to, decimals, prefix, suffix, duration, reduce]);
  return <span ref={ref}>{prefix}{(0).toFixed(decimals)}{suffix}</span>;
}

/* ---------------- Spotlight card helper ---------------- */
export function spotlightMove(e: React.PointerEvent<HTMLElement>) {
  const el = (e.currentTarget.closest('.spotlight') as HTMLElement) || e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - r.left}px`);
  el.style.setProperty('--my', `${e.clientY - r.top}px`);
}

/* ---------------- Platform icon ---------------- */
export function PlatformIcon({ platform, size = 14 }: { platform: ClipItem['platform']; size?: number }) {
  if (platform === 'tiktok')
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-label="TikTok"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.3 0 .59.04.87.13V9.4a6.33 6.33 0 0 0-.87-.06A6.34 6.34 0 0 0 3 15.68a6.34 6.34 0 0 0 10.82 4.49 6.27 6.27 0 0 0 1.87-4.5V8.67a8.28 8.28 0 0 0 4.88 1.58V6.8a4.86 4.86 0 0 1-.98-.11z" /></svg>);
  if (platform === 'reels')
    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-label="Instagram Reels"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg>);
  return (<svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-label="YouTube Shorts"><path d="M10 14.65v-5.3L15 12l-5 2.65zm7.77-4.33-1.2-.5L18 9.06a3.75 3.75 0 0 0-3.51-6.62L6 6.94a3.75 3.75 0 0 0 .22 6.74l1.2.5L6 14.93a3.75 3.75 0 0 0 3.51 6.63l8.5-4.5a3.75 3.75 0 0 0-.24-6.74z" /></svg>);
}

/* ---------------- Phone with lazy video + kinetic caption ---------------- */
export function Phone({ clip, style, className, showCaption = true, showMeta = true, eager = false }: { clip: ClipItem; style?: React.CSSProperties; className?: string; showCaption?: boolean; showMeta?: boolean; eager?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { margin: '15% 0px' });
  const [loaded, setLoaded] = useState(eager);

  useEffect(() => {
    if (inView) setLoaded(true);
    const v = vid.current;
    if (!v) return;
    if (inView) v.play().catch(() => {});
    else v.pause();
  }, [inView, loaded]);

  return (
    <div ref={ref} className={`phone ${className || ''}`} style={style} data-cursor="watch">
      <div className="phone-island" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="poster" src={clip.poster} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" />
      {loaded && <video ref={vid} src={clip.video} muted loop playsInline preload="metadata" poster={clip.poster} aria-label={`${clip.niche} sample clip`} />}
      <div className="phone-ui">
        {showMeta ? (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 10, fontWeight: 700, padding: '4px 8px', borderRadius: 99, background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(6px)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{clip.niche}</span>
            <span style={{ width: 26, height: 26, borderRadius: 99, background: 'rgba(0,0,0,0.55)', display: 'grid', placeItems: 'center' }}><PlatformIcon platform={clip.platform} size={13} /></span>
          </div>
        ) : <span />}
        {showCaption && <KineticCaption text={clip.caption} play={inView} />}
        {showMeta ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 22, height: 22, borderRadius: 99, background: 'var(--accent)', color: '#000', fontSize: 10, fontWeight: 900, display: 'grid', placeItems: 'center' }}>C</span>
            <span className="mono" style={{ fontSize: 10, opacity: 0.85 }}>{clip.format}</span>
            <span style={{ marginLeft: 'auto', display: 'flex', gap: 2, alignItems: 'flex-end', height: 12 }}>
              {[0, 1, 2, 3].map((i) => (
                <motion.span key={i} style={{ width: 2, background: 'var(--accent)', borderRadius: 2 }} animate={{ height: [3, 12, 5, 10, 3] }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }} />
              ))}
            </span>
          </div>
        ) : <span />}
      </div>
    </div>
  );
}

/* word-by-word pop captions, loop while visible */
export function KineticCaption({ text, play }: { text: string; play: boolean }) {
  const words = text.split(' ');
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!play) return;
    const t = setInterval(() => setN((v) => (v >= words.length + 6 ? 0 : v + 1)), 260);
    return () => clearInterval(t);
  }, [play, words.length]);
  return (
    <div className="kcap" style={{ minHeight: '2.2em', maxWidth: '90%' }}>
      {words.map((w, i) => {
        const hl = w.startsWith('*');
        return (
          <motion.span
            key={i}
            className={hl ? 'hl' : undefined}
            style={{ display: 'inline-block', marginRight: '0.25em' }}
            animate={i < n ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.6, y: 8 }}
            transition={{ type: 'spring', stiffness: 600, damping: 22 }}
          >
            {w.replace(/\*/g, '')}
          </motion.span>
        );
      })}
    </div>
  );
}
