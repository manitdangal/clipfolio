'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useVelocity, useSpring, useTransform, useAnimationFrame, useMotionValue } from 'motion/react';

const ITEMS = ['TikTok', 'Instagram Reels', 'YouTube Shorts', 'Podcasts', 'Streamers', 'Brands', 'Musicians', 'Coaches', 'Gaming', 'Faith', 'X / Twitter', 'LinkedIn'];

/** infinite marquee whose speed + direction react to scroll velocity */
function Row({ base, children, skew = 0, accent = false }: { base: number; children: React.ReactNode; skew?: number; accent?: boolean }) {
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(vel, [-1500, 0, 1500], [-4, 1, 4], { clamp: false });
  const dir = useRef(1);
  const wrap = useRef<HTMLDivElement>(null);

  useAnimationFrame((_, delta) => {
    const f = factor.get();
    if (f < 0) dir.current = -1; else if (f > 0) dir.current = 1;
    let move = dir.current * base * (delta / 1000) * Math.max(1, Math.abs(f));
    const w = (wrap.current?.scrollWidth || 2) / 2;
    let nx = x.get() - move;
    if (nx <= -w) nx += w;
    if (nx > 0) nx -= w;
    x.set(nx);
  });

  return (
    <div style={{ overflow: 'hidden', transform: `rotate(${skew}deg)`, background: accent ? 'var(--accent)' : 'var(--bg-2)', color: accent ? '#060608' : 'var(--text-primary)', padding: '18px 0', borderBlock: accent ? 'none' : '1px solid var(--border-subtle)' }}>
      <motion.div ref={wrap} className="ticker" style={{ x }}>
        {children}{children}
      </motion.div>
    </div>
  );
}

export default function Ticker() {
  const items = (
    <div style={{ display: 'flex', flexShrink: 0 }}>
      {ITEMS.map((t) => (
        <span key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: 28, paddingRight: 28, fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 'clamp(1.6rem, 3.4vw, 2.8rem)', letterSpacing: '-0.03em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
          {t}
          <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden><path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="currentColor" /></svg>
        </span>
      ))}
    </div>
  );
  return (
    <section aria-label="Platforms and niches" style={{ position: 'relative', padding: '40px 0', overflow: 'hidden' }}>
      <Row base={60} skew={-2} accent>{items}</Row>
      <div style={{ marginTop: -8 }}>
        <Row base={-40} skew={1}>{items}</Row>
      </div>
    </section>
  );
}
