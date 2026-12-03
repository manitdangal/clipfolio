'use client';

import React from 'react';
import { CountUp, FadeUp } from './fx';

// Agency-reported figures — keep these in line with your real numbers.
const STATS = [
  { to: 48.6, dec: 1, suf: 'M', label: 'Verified views delivered', sub: 'across creator partners' },
  { to: 10.2, dec: 1, suf: 'M', label: 'Views in month one', sub: 'first 30 days of operation' },
  { to: 71.4, dec: 1, suf: '%', label: 'Average retention', sub: 'top-quartile for short-form' },
  { to: 48, dec: 0, suf: 'h', label: 'First clips live', sub: 'after your campaign is funded' },
];

export default function Stats() {
  return (
    <section className="section" style={{ paddingBlock: 'clamp(60px, 8vw, 110px)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', borderTop: '1px solid var(--border-subtle)' }}>
          {STATS.map((s, i) => (
            <FadeUp key={s.label} delay={i * 0.08} style={{ padding: '36px 24px 8px 0', borderBottom: '1px solid var(--border-subtle)' }}>
              <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 'clamp(3.4rem, 7vw, 6rem)', letterSpacing: '-0.05em', lineHeight: 0.9, fontVariantNumeric: 'tabular-nums' }}>
                <CountUp to={s.to} decimals={s.dec} suffix={s.suf} />
              </div>
              <div style={{ marginTop: 14, fontWeight: 700 }}>{s.label}</div>
              <div className="mono" style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2, marginBottom: 24 }}>{s.sub}</div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
