'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { nichesData } from '@/data/niches';
import { clipsData } from '@/data/clips';
import { Phone, RevealWords, EASE } from './fx';

const CLIP_FOR: Record<string, string> = {
  podcasts: 'c1', music: 'c7', 'business-finance': 'c11', comedy: 'c13', 'health-fitness': 'c5',
  gaming: 'c3', 'true-crime': 'c6', education: 'c9', tech: 'c14', 'faith-based': 'c2', other: 'c8',
};

export default function Niches() {
  const [active, setActive] = useState(nichesData[0].id);
  const n = nichesData.find((x) => x.id === active)!;
  const clip = clipsData.find((c) => c.id === CLIP_FOR[active]) || clipsData[0];

  return (
    <section id="niches" className="section" style={{ background: 'var(--bg-2)', borderBlock: '1px solid var(--border-subtle)' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Your niche, our playbook</span>
          <RevealWords as="h2" text="Every niche hooks *differently.*" />
          <p>Pick yours to see how we&apos;d cut it.</p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 48 }}>
          {nichesData.map((x) => {
            const on = x.id === active;
            return (
              <button key={x.id} onClick={() => setActive(x.id)} aria-pressed={on}
                style={{ position: 'relative', padding: '10px 18px', borderRadius: 999, fontWeight: 600, fontSize: '0.92rem', color: on ? '#060608' : 'var(--text-secondary)', border: '1px solid var(--border-subtle)', transition: 'color .3s' }}>
                {on && <motion.span layoutId="niche-pill" style={{ position: 'absolute', inset: -1, borderRadius: 999, background: 'var(--accent)', zIndex: 0 }} transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                <span style={{ position: 'relative' }}>{x.name}</span>
              </button>
            );
          })}
        </div>

        <div className="niche-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) clamp(220px, 24vw, 300px)', gap: 'clamp(28px, 5vw, 72px)', alignItems: 'center' }}>
          <AnimatePresence mode="wait">
            <motion.div key={n.id} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }} transition={{ duration: 0.5, ease: EASE }}>
              <h3 style={{ fontSize: 'clamp(1.8rem, 3.6vw, 3rem)', marginBottom: 18 }}>{n.tagline}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', marginBottom: 28 }}>{n.approach}</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, marginBottom: 28 }}>
                {[['Hook style', n.hookStyle], ['Ideal length', n.idealLength], ['Pacing', n.pacing], ['We optimise for', n.targetMetrics]].map(([k, v], i) => (
                  <motion.div key={k} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.06, ease: EASE, duration: 0.5 }} className="card" style={{ padding: 16, borderRadius: 16 }}>
                    <div className="mono" style={{ fontSize: 11, color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 6 }}>{k}</div>
                    <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{v}</div>
                  </motion.div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 28 }}>
                {n.exampleTopics.map((t) => <span key={t} className="pill">{t}</span>)}
              </div>
              <a href="#book" className="btn btn-primary">{n.ctaText.replace(' →', '')} <ArrowRight size={16} /></a>
            </motion.div>
          </AnimatePresence>

          <div style={{ position: 'relative' }}>
            <motion.div aria-hidden animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              style={{ position: 'absolute', inset: '-14%', borderRadius: '50%', background: 'conic-gradient(from 0deg, transparent, rgba(212,255,0,0.25), transparent 40%)', filter: 'blur(30px)' }} />
            <AnimatePresence mode="wait">
              <motion.div key={clip.id} initial={{ opacity: 0, rotateY: -70, scale: 0.9 }} animate={{ opacity: 1, rotateY: 0, scale: 1 }} exit={{ opacity: 0, rotateY: 70, scale: 0.9 }} transition={{ duration: 0.55, ease: EASE }} style={{ perspective: 1000 }}>
                <Phone clip={clip} eager />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 820px) { .niche-grid { grid-template-columns: 1fr !important; } .niche-grid > div:last-child { max-width: 260px; margin: 0 auto; } }`}</style>
    </section>
  );
}
