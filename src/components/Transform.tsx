'use client';

import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence } from 'motion/react';
import { PlatformIcon, EASE } from './fx';

const STEPS = [
  { k: '01', t: 'Find the hook', d: 'We scan the full episode for the 30–60 seconds with the most tension, the boldest claim, or the biggest laugh.' },
  { k: '02', t: 'Reframe to 9:16', d: 'Speaker-tracked vertical framing so nothing important ever gets cropped out.' },
  { k: '03', t: 'Caption & score', d: 'Word-by-word kinetic captions, punch-in zooms, sound design and a hook that lands in under 2 seconds.' },
  { k: '04', t: 'Flood the feeds', d: 'Dozens of clippers post natively across TikTok, Reels and Shorts at the same time.' },
];

const CAPTION = ['THE', 'ONE', 'THING', 'NOBODY', 'TELLS', 'YOU'];

export default function Transform() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [step, setStep] = useState(0);
  useMotionValueEvent(p, 'change', (v) => setStep(Math.min(3, Math.floor(v * 4.2))));

  // frame morph 16:9 -> 9:16
  const w = useTransform(p, [0.18, 0.42], ['min(78vw, 980px)', 'min(31vh, 300px)']);
  const h = useTransform(p, [0.18, 0.42], ['min(44vw, 551px)', 'min(55vh, 533px)']);
  const radius = useTransform(p, [0.18, 0.42], [18, 34]);
  const timeline = useTransform(p, [0, 0.2], ['0%', '100%']);
  const scanX = useTransform(p, [0, 0.2], ['0%', '100%']);
  const scanOpacity = useTransform(p, [0, 0.03, 0.18, 0.22], [0, 1, 1, 0]);
  const capOpacity = useTransform(p, [0.45, 0.5], [0, 1]);
  const words = useTransform(p, [0.48, 0.66], [0, CAPTION.length]);
  const [wn, setWn] = useState(0);
  useMotionValueEvent(words, 'change', (v) => setWn(Math.floor(v)));
  const hookScore = useTransform(p, [0.5, 0.7], [0, 97]);
  const [score, setScore] = useState(0);
  useMotionValueEvent(hookScore, 'change', (v) => setScore(Math.round(v)));
  const fly = useTransform(p, [0.74, 0.92], [0, 1]);
  const leftX = useTransform(fly, [0, 1], ['0%', '-118%']);
  const rightX = useTransform(fly, [0, 1], ['0%', '118%']);
  const sideRot = useTransform(fly, [0, 1], [0, 8]);
  const sideRotN = useTransform(fly, [0, 1], [0, -8]);
  const sideOp = useTransform(fly, [0, 0.15], [0, 1]);

  return (
    <section ref={ref} id="services-intro" style={{ position: 'relative', height: '420vh' }}>
      <div style={{ position: 'sticky', top: 0, height: '100svh', overflow: 'hidden', display: 'grid', placeItems: 'center' }}>
        {/* step copy */}
        <div className="container" style={{ position: 'absolute', top: 'clamp(84px, 12vh, 120px)', left: 0, right: 0, zIndex: 5, pointerEvents: 'none' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 24, flexWrap: 'wrap' }}>
            <div style={{ maxWidth: 520 }}>
              <span className="eyebrow">How a clip is born</span>
              <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -20, filter: 'blur(6px)' }} transition={{ duration: 0.45, ease: EASE }}>
                  <h2 style={{ fontSize: 'clamp(2rem, 4.6vw, 3.8rem)' }}>
                    <span className="mono accent" style={{ fontSize: '0.4em', verticalAlign: 'super', marginRight: 10 }}>{STEPS[step].k}</span>
                    {STEPS[step].t}
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', marginTop: 12, maxWidth: 440 }}>{STEPS[step].d}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="hide-mobile" style={{ display: 'flex', gap: 6, marginTop: 8 }}>
              {STEPS.map((s, i) => (
                <div key={s.k} style={{ width: 44, height: 4, borderRadius: 4, background: i <= step ? 'var(--accent)' : 'rgba(255,255,255,0.12)', transition: 'background .4s' }} />
              ))}
            </div>
          </div>
        </div>

        {/* the frame */}
        <div style={{ position: 'relative', marginTop: 'clamp(120px, 18vh, 200px)' }}>
          {/* side phones that fly out */}
          {[{ x: leftX, r: sideRotN, pl: 'tiktok' as const, src: 'creator-talk' }, { x: rightX, r: sideRot, pl: 'shorts' as const, src: 'on-camera' }].map((s, i) => (
            <motion.div key={i} style={{ position: 'absolute', inset: 0, x: s.x, rotate: s.r, opacity: sideOp, borderRadius: 34, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.14)', background: '#000' }}>
              <video src={`/clips/${s.src}.mp4`} poster={`/clips/${s.src}.jpg`} muted loop autoPlay playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <span style={{ position: 'absolute', top: 14, right: 14, width: 34, height: 34, borderRadius: 99, background: 'rgba(0,0,0,0.6)', display: 'grid', placeItems: 'center' }}><PlatformIcon platform={s.pl} size={16} /></span>
            </motion.div>
          ))}

          <motion.div style={{ width: w, height: h, borderRadius: radius, overflow: 'hidden', position: 'relative', background: '#000', border: '1px solid rgba(255,255,255,0.14)', boxShadow: '0 40px 120px -30px rgba(212,255,0,0.25)' }}>
            <video src="/clips/studio-wide.mp4" poster="/clips/studio-wide.jpg" muted loop autoPlay playsInline style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />

            {/* AI scan line while finding the hook */}
            <motion.div style={{ position: 'absolute', top: 0, bottom: 0, left: scanX, width: 2, background: 'var(--accent)', boxShadow: '0 0 30px 6px rgba(212,255,0,0.6)', opacity: scanOpacity }} />

            {/* fake editor timeline */}
            <motion.div style={{ position: 'absolute', left: 16, right: 16, bottom: 16, opacity: scanOpacity }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 6 }} className="mono">
                <span>EP. 112 — 01:24:07</span><span className="accent">HOOK FOUND @ 47:12</span>
              </div>
              <div style={{ height: 30, borderRadius: 6, background: 'rgba(0,0,0,0.6)', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 2, padding: '0 4px' }}>
                {Array.from({ length: 90 }).map((_, k) => (
                  <span key={k} style={{ flex: 1, height: `${Math.round(20 + Math.abs(Math.sin(k * 1.7)) * 70)}%`, background: k > 50 && k < 58 ? 'var(--accent)' : 'rgba(255,255,255,0.35)', borderRadius: 2 }} />
                ))}
                <motion.span style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: timeline, background: 'rgba(212,255,0,0.12)' }} />
              </div>
            </motion.div>

            {/* kinetic caption */}
            <motion.div style={{ position: 'absolute', left: 0, right: 0, top: '58%', opacity: capOpacity, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', padding: '0 18px', gap: '0 8px' }}>
              {CAPTION.map((c, k) => (
                <motion.span key={k} className="kcap" style={{ fontSize: 'clamp(1.1rem, 2.6vh, 1.6rem)', color: c === 'NOBODY' ? 'var(--accent)' : '#fff' }}
                  animate={k < wn ? { scale: 1, opacity: 1, y: 0 } : { scale: 0.4, opacity: 0, y: 10 }} transition={{ type: 'spring', stiffness: 500, damping: 20 }}>
                  {c}
                </motion.span>
              ))}
            </motion.div>

            {/* hook score */}
            <motion.div style={{ position: 'absolute', top: 16, left: 16, opacity: capOpacity, padding: '6px 10px', borderRadius: 10, background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(8px)' }}>
              <div className="mono" style={{ fontSize: 9, color: 'var(--text-secondary)' }}>HOOK SCORE</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 22, color: 'var(--accent)', lineHeight: 1 }}>{score}</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
