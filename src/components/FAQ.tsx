'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus } from 'lucide-react';
import { faqsData } from '@/data/faqs';
import { RevealWords, FadeUp, EASE } from './fx';

export default function FAQ() {
  const [open, setOpen] = useState<string | null>(faqsData[0].id);
  return (
    <section id="faq" className="section">
      <div className="container faq-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 0.8fr) minmax(0, 1.2fr)', gap: 'clamp(32px, 6vw, 96px)' }}>
        <div>
          <span className="eyebrow">FAQ</span>
          <RevealWords as="h2" className="h2" text="Questions, *answered.*" />
          <p style={{ color: 'var(--text-secondary)', marginTop: 18, maxWidth: 360 }}>Still unsure? Ask us anything on a free 15-minute call.</p>
          <a href="#book" className="btn btn-secondary" style={{ marginTop: 24 }}>Ask on a call →</a>
        </div>
        <div>
          {faqsData.map((f, i) => {
            const on = open === f.id;
            return (
              <FadeUp key={f.id} delay={i * 0.05} y={20}>
                <div style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <button onClick={() => setOpen(on ? null : f.id)} aria-expanded={on}
                    style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 20, padding: '26px 0', textAlign: 'left' }}>
                    <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 'clamp(1.1rem, 1.8vw, 1.4rem)', letterSpacing: '-0.02em', color: on ? 'var(--accent)' : '#fff', transition: 'color .3s' }}>{f.question}</span>
                    <motion.span animate={{ rotate: on ? 45 : 0, backgroundColor: on ? 'rgba(212,255,0,1)' : 'rgba(255,255,255,0.06)', color: on ? '#060608' : '#fff' }} transition={{ duration: 0.35, ease: EASE }}
                      style={{ width: 38, height: 38, borderRadius: 99, display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                      <Plus size={18} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: EASE }} style={{ overflow: 'hidden' }}>
                        <p style={{ color: 'var(--text-secondary)', paddingBottom: 26, maxWidth: 620 }}>{f.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
      <style>{`@media (max-width: 860px) { .faq-grid { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}
