'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import Logo from './Logo';
import { EASE } from './fx';

const NAV = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#niches', label: 'Niches' },
  { href: '#process', label: 'Process' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
];

export default function Header() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(v > prev && v > 400 && !open);
    setSolid(v > 30);
  });

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50, padding: '14px 0' }}
      >
        <div className="container">
          <div
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
              padding: '10px 10px 10px 18px', borderRadius: 999,
              background: solid ? 'rgba(10,10,14,0.72)' : 'transparent',
              border: `1px solid ${solid ? 'var(--border-subtle)' : 'transparent'}`,
              backdropFilter: solid ? 'blur(16px) saturate(140%)' : 'none',
              transition: 'all .4s var(--ease-out)',
            }}
          >
            <a href="#" aria-label="Clipfolio home"><Logo size={26} showAgency={false} /></a>

            <nav className="hide-mobile" style={{ display: 'flex', gap: 4 }}>
              {NAV.map((n) => (
                <a key={n.href} href={n.href} className="navlink" style={{ padding: '8px 14px', borderRadius: 999, fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-secondary)', transition: 'color .2s, background .2s' }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.background = 'transparent'; }}
                >{n.label}</a>
              ))}
            </nav>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <a href="#book" className="btn btn-primary btn-sm hide-mobile" data-cursor="">
                <span>Book a call</span><ArrowUpRight size={16} />
              </a>
              <button className="show-mobile" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}
                style={{ width: 44, height: 44, borderRadius: 999, background: 'rgba(255,255,255,0.08)', display: 'grid', placeItems: 'center' }}>
                {open ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: 'circle(0% at 92% 40px)' }}
            animate={{ clipPath: 'circle(150% at 92% 40px)' }}
            exit={{ clipPath: 'circle(0% at 92% 40px)' }}
            transition={{ duration: 0.7, ease: EASE }}
            style={{ position: 'fixed', inset: 0, zIndex: 49, background: 'var(--accent)', color: '#060608', padding: '110px 28px 40px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
          >
            <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {[...NAV, { href: '#book', label: 'Book a call' }].map((n, i) => (
                <motion.a key={n.href} href={n.href} onClick={() => setOpen(false)}
                  initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 + i * 0.05, ease: EASE, duration: 0.6 }}
                  style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.4rem, 11vw, 3.6rem)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.05 }}>
                  {n.label}
                </motion.a>
              ))}
            </nav>
            <p className="mono" style={{ fontSize: 13 }}>Short-form clipping & distribution agency</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
