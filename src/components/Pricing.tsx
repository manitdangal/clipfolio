'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Check, ArrowRight } from 'lucide-react';
import { pricingTiers } from '@/data/pricing';
import { FadeUp, RevealWords, spotlightMove, Magnetic } from './fx';

export default function Pricing() {
  return (
    <section id="pricing" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Pricing</span>
          <RevealWords as="h2" text="Campaigns, not *retainers.*" />
          <p>Fund a campaign, get verified reach. No long contracts, and you scale up only when it&apos;s working.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, alignItems: 'stretch' }}>
          {pricingTiers.map((t, i) => {
            const pop = !!t.popular;
            return (
              <FadeUp key={t.id} delay={i * 0.1} style={{ position: 'relative', borderRadius: 28, padding: pop ? 2 : 0, overflow: 'hidden' }}>
                {pop && (
                  <motion.div aria-hidden animate={{ rotate: 360 }} transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                    style={{ position: 'absolute', inset: '-60%', background: 'conic-gradient(from 0deg, transparent 0 60%, var(--accent) 75%, transparent 90%)' }} />
                )}
                <div className="card spotlight" onPointerMove={spotlightMove}
                  style={{ position: 'relative', height: '100%', borderRadius: pop ? 26 : 28, padding: 'clamp(26px, 3vw, 36px)', display: 'flex', flexDirection: 'column', background: pop ? '#0f0f13' : 'var(--bg-card)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                    <span className="mono" style={{ fontSize: 12, textTransform: 'uppercase', color: pop ? 'var(--accent)' : 'var(--text-muted)' }}>{t.badge}</span>
                    {pop && <span className="pill" style={{ background: 'var(--accent)', color: '#060608', border: 0, fontWeight: 800 }}>★ Most picked</span>}
                  </div>
                  <h3 style={{ fontSize: '1.8rem' }}>{t.name}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: 8, minHeight: 66 }}>{t.description}</p>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, margin: '22px 0', paddingBottom: 22, borderBottom: '1px solid var(--border-subtle)', flexWrap: 'wrap' }}>
                    <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 'clamp(2.2rem, 3.4vw, 3rem)', letterSpacing: '-0.04em', color: pop ? 'var(--accent)' : '#fff' }}>{t.price}</span>
                    <span style={{ color: 'var(--text-muted)' }}>{t.period}</span>
                  </div>
                  <div style={{ display: 'grid', gap: 8, marginBottom: 24 }}>
                    {[t.volume, t.turnaround, t.platforms].map((s) => (
                      <div key={s} className="mono" style={{ fontSize: 12.5, padding: '9px 12px', borderRadius: 10, background: 'rgba(255,255,255,0.04)' }}>{s}</div>
                    ))}
                  </div>
                  <ul style={{ listStyle: 'none', display: 'grid', gap: 11, marginBottom: 30 }}>
                    {t.features.map((f) => (
                      <li key={f} style={{ display: 'flex', gap: 10, fontSize: '0.93rem', color: '#dcdce0' }}>
                        <Check size={17} color="var(--accent)" style={{ flexShrink: 0, marginTop: 2 }} />{f}
                      </li>
                    ))}
                  </ul>
                  <div style={{ marginTop: 'auto' }}>
                    <a href="#book" className={`btn ${pop ? 'btn-primary' : 'btn-secondary'}`} style={{ width: '100%', padding: '16px' }}>{t.ctaText} <ArrowRight size={16} /></a>
                    <p className="mono" style={{ textAlign: 'center', fontSize: 11, color: 'var(--text-muted)', marginTop: 10 }}>Starts with a free 15-min call</p>
                  </div>
                </div>
              </FadeUp>
            );
          })}
        </div>

        <FadeUp>
          <div className="card" style={{ marginTop: 28, padding: 'clamp(22px, 3vw, 32px)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap' }}>
            <div>
              <h3 style={{ fontSize: '1.4rem' }}>Not sure which fits?</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Final pricing depends on volume and creative scope. We&apos;ll build a custom proposal on the call.</p>
            </div>
            <Magnetic><a href="#book" className="btn btn-primary">Get a custom quote <ArrowRight size={16} /></a></Magnetic>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
