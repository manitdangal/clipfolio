'use client';

import React, { useLayoutEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { clipsData } from '@/data/clips';
import { Phone, RevealWords } from './fx';

/** pinned section: vertical scroll drives a horizontal reel of phones */
export default function ClipWall() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);

  useLayoutEffect(() => {
    const calc = () => setDist(Math.max(0, (track.current?.scrollWidth || 0) - window.innerWidth));
    calc();
    window.addEventListener('resize', calc);
    return () => window.removeEventListener('resize', calc);
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const x = useSpring(useTransform(scrollYProgress, [0, 1], [0, -dist]), { stiffness: 120, damping: 30, mass: 0.3 });
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section ref={section} id="work" style={{ position: 'relative', height: `calc(100svh + ${dist}px)` }}>
      <div style={{ position: 'sticky', top: 0, height: '100svh', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div className="container" style={{ marginBottom: 'clamp(24px, 4vh, 48px)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap' }}>
          <div>
            <span className="eyebrow">The work</span>
            <RevealWords as="h2" className="h2" text="Clips that *stop* thumbs." />
          </div>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 380 }}>
            Every format we cut: hooks, captions, pacing and sound, built for each niche. Keep scrolling.
          </p>
        </div>

        <motion.div ref={track} style={{ x, display: 'flex', gap: 'clamp(14px, 2vw, 28px)', paddingLeft: 'max(24px, calc((100vw - 1280px) / 2 + 24px))', paddingRight: 80, width: 'max-content' }}>
          {clipsData.map((clip, i) => (
            <motion.div
              key={clip.id}
              initial={{ opacity: 0, y: 80, rotate: i % 2 ? 3 : -3 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: (i % 5) * 0.06 }}
              whileHover={{ y: -14, scale: 1.03 }}
              style={{ width: 'clamp(190px, 19vw, 270px)', flexShrink: 0, marginTop: i % 2 ? 40 : 0 }}
            >
              <Phone clip={clip} />
            </motion.div>
          ))}
        </motion.div>

        <div className="container" style={{ marginTop: 'clamp(24px, 4vh, 44px)' }}>
          <div style={{ height: 2, background: 'rgba(255,255,255,0.08)', borderRadius: 2, overflow: 'hidden' }}>
            <motion.div style={{ height: '100%', width: bar, background: 'var(--accent)' }} />
          </div>
          <p className="mono" style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 10 }}>Sample edits. Stock footage via Mixkit.</p>
        </div>
      </div>
    </section>
  );
}
