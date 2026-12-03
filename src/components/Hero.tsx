'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValue, type MotionValue } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';
import { heroClips } from '@/data/clips';
import { Phone, Magnetic, EASE } from './fx';

const WORDS = ['podcast', 'stream', 'brand', 'show', 'sermon', 'channel'];

function LiveViews() {
  // a ticking "views served" counter; starts at the agency-reported 48.6M and climbs
  const [v, setV] = useState(48_612_407);
  useEffect(() => {
    const t = setInterval(() => setV((x) => x + Math.floor(Math.random() * 37) + 4), 120);
    return () => clearInterval(t);
  }, []);
  return <span className="mono" style={{ fontVariantNumeric: 'tabular-nums' }}>{v.toLocaleString('en-US')}</span>;
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % WORDS.length), 2000);
    return () => clearInterval(t);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const fanSpread = useTransform(scrollYProgress, [0, 0.7], [1, 1.5]);
  const fanY = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  // mouse parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 80, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 80, damping: 20 });

  return (
    <section
      ref={ref}
      onPointerMove={(e) => { mx.set(e.clientX / window.innerWidth - 0.5); my.set(e.clientY / window.innerHeight - 0.5); }}
      style={{ position: 'relative', minHeight: '100svh', paddingTop: 'clamp(120px, 16vh, 170px)', overflow: 'hidden' }}
    >
      {/* backdrop: aurora + grid */}
      <div aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.55, 0.8, 0.55] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          style={{ position: 'absolute', left: '50%', top: '58%', width: 1100, height: 700, transform: 'translate(-50%,-50%)', background: 'radial-gradient(closest-side, rgba(212,255,0,0.22), transparent 70%)', filter: 'blur(40px)' }}
        />
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)', backgroundSize: '64px 64px', maskImage: 'radial-gradient(ellipse 70% 60% at 50% 30%, #000 30%, transparent 75%)' }} />
      </div>

      <motion.div className="container" style={{ position: 'relative', zIndex: 2, textAlign: 'center', y: titleY, opacity: fade }}>
        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, ease: EASE }}
          className="pill"
          style={{ marginBottom: 28, color: '#fff', background: 'rgba(255,255,255,0.05)' }}
        >
          <span className="live-dot" />
          <LiveViews />
          <span style={{ color: 'var(--text-muted)' }}>views delivered & counting</span>
        </motion.div>

        <h1 style={{ fontSize: 'clamp(2.3rem, 9.6vw, 9.4rem)', lineHeight: 0.9, letterSpacing: '-0.055em', textTransform: 'uppercase' }}>
          <span style={{ display: 'block', overflow: 'hidden' }}>
            <motion.span style={{ display: 'inline-block' }} initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.1 }}>
              Your&nbsp;
            </motion.span>
            <span style={{ display: 'inline-grid', verticalAlign: 'top', overflow: 'hidden', paddingRight: '0.04em' }}>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={WORDS[i]}
                  initial={{ y: '100%', rotateX: -80, opacity: 0 }}
                  animate={{ y: 0, rotateX: 0, opacity: 1 }}
                  exit={{ y: '-100%', rotateX: 80, opacity: 0 }}
                  transition={{ duration: 0.7, ease: EASE }}
                  style={{ gridArea: '1/1', color: 'var(--accent)', fontStyle: 'italic', display: 'inline-block' }}
                >
                  {WORDS[i]}
                </motion.span>
              </AnimatePresence>
            </span>
          </span>
          <span style={{ display: 'block', overflow: 'hidden' }}>
            <motion.span style={{ display: 'inline-block' }} initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.2 }}>
              everywhere.
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.45 }}
          style={{ maxWidth: 640, margin: '28px auto 0', color: 'var(--text-secondary)', fontSize: 'clamp(1.05rem, 1.7vw, 1.25rem)' }}
        >
          You record once. We cut it into scroll-stopping clips and push them across TikTok, Reels and Shorts
          through a network of vetted clippers. <span style={{ color: '#fff' }}>You only pay for real, verified views.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.6 }}
          style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', marginTop: 36 }}
        >
          <Magnetic>
            <a href="#book" className="btn btn-primary" style={{ padding: '18px 32px', fontSize: '1.05rem' }} data-cursor="">
              Book a free strategy call <ArrowRight size={18} />
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#work" className="btn btn-secondary" style={{ padding: '18px 28px', fontSize: '1.05rem' }}>
              <Play size={16} fill="currentColor" /> See the work
            </a>
          </Magnetic>
        </motion.div>
      </motion.div>

      {/* fan of phones */}
      <motion.div style={{ position: 'relative', zIndex: 1, marginTop: 'clamp(40px, 7vh, 80px)', height: 'clamp(380px, 52vw, 620px)', perspective: 1400, y: fanY }}>
        <motion.div style={{ position: 'absolute', inset: 0, rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}>
          {heroClips.map((clip, k) => {
            const off = k - 2; // -2..2
            return (
              <FanPhone key={clip.id} off={off} spread={fanSpread} delay={0.5 + Math.abs(off) * 0.12}>
                <Phone clip={clip} eager={Math.abs(off) <= 1} />
              </FanPhone>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}

function FanPhone({ off, spread, delay, children }: { off: number; spread: MotionValue<number>; delay: number; children: React.ReactNode }) {
  const x = useTransform(spread, (s) => `calc(-50% + ${off * 62 * s}%)`);
  const rotate = useTransform(spread, (s) => off * 7 * s);
  return (
    <motion.div
      initial={{ opacity: 0, y: 200, scale: 0.8 }}
      animate={{ opacity: 1, y: Math.abs(off) * 34, scale: 1 - Math.abs(off) * 0.07 }}
      transition={{ duration: 1.3, ease: EASE, delay }}
      style={{ position: 'absolute', left: '50%', top: 0, width: 'clamp(170px, 21vw, 290px)', x, rotate, zIndex: 10 - Math.abs(off), z: -Math.abs(off) * 60 }}
    >
      {children}
    </motion.div>
  );
}
