'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import Logo from './Logo';
import { Magnetic, RevealWords } from './fx';

const SOCIALS = [
  { label: 'Instagram', href: 'https://instagram.com/clipfolio.agency' },
  { label: 'TikTok', href: 'https://tiktok.com/@clipfolio.agency' },
  { label: 'X / Twitter', href: 'https://x.com/clipfolioagency' },
];

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const wordY = useTransform(scrollYProgress, [0, 1], ['40%', '0%']);
  const wordScale = useTransform(scrollYProgress, [0, 1], [0.85, 1]);

  return (
    <footer ref={ref} style={{ position: 'relative', overflow: 'hidden', borderTop: '1px solid var(--border-subtle)', paddingTop: 'clamp(80px, 10vw, 140px)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 'clamp(60px, 8vw, 110px)' }}>
          <span className="eyebrow">Ready when you are</span>
          <RevealWords as="h2" text="Stop posting into the *void.*" style={{ fontSize: 'clamp(2.6rem, 8vw, 7rem)', display: 'block' }} />
          <div style={{ marginTop: 36 }}>
            <Magnetic strength={0.5}>
              <a href="#book" data-cursor="let's go" className="btn btn-primary" style={{ padding: '22px 40px', fontSize: '1.15rem' }}>
                Book your free strategy call <ArrowUpRight size={20} />
              </a>
            </Magnetic>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 32, flexWrap: 'wrap', paddingBottom: 40, borderBottom: '1px solid var(--border-subtle)' }}>
          <div style={{ maxWidth: 320 }}>
            <Logo size={28} />
            <p style={{ color: 'var(--text-secondary)', marginTop: 14, fontSize: '0.95rem' }}>
              Short-form clipping & distribution for podcasts, creators and brands.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 'clamp(32px, 6vw, 80px)', flexWrap: 'wrap' }}>
            <div>
              <div className="mono" style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 14 }}>EXPLORE</div>
              {[['#work', 'Work'], ['#services', 'Services'], ['#niches', 'Niches'], ['#pricing', 'Pricing'], ['#faq', 'FAQ']].map(([h, l]) => (
                <a key={h} href={h} style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: 8 }}>{l}</a>
              ))}
            </div>
            <div>
              <div className="mono" style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 14 }}>FOLLOW</div>
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-secondary)', marginBottom: 8 }}>
                  {s.label} <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', padding: '22px 0', fontSize: 13, color: 'var(--text-muted)' }}>
          <span>© {new Date().getFullYear()} Clipfolio Agency</span>
          <span className="mono">Sample footage: Mixkit (free license)</span>
        </div>
      </div>

      <motion.div aria-hidden style={{ y: wordY, scale: wordScale, textAlign: 'center', fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 'clamp(5rem, 22vw, 22rem)', letterSpacing: '-0.07em', lineHeight: 0.78, color: 'transparent', WebkitTextStroke: '1px rgba(212,255,0,0.35)', userSelect: 'none', whiteSpace: 'nowrap', marginBottom: '-0.06em' }}>
        clipfolio
      </motion.div>
    </footer>
  );
}
