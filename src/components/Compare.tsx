'use client';

import React from 'react';
import { Check, X } from 'lucide-react';
import { motion } from 'motion/react';
import { RevealWords, FadeUp } from './fx';

const ROWS: [string, boolean | string, boolean | string, boolean | string][] = [
  ['Clips per month', '4–8', '15–30', '30–120+'],
  ['Accounts posting your content', '1 (yours)', '1 (yours)', 'Dozens of clippers'],
  ['Hook testing at scale', false, false, true],
  ['Bot & fraud screening', false, false, true],
  ['You only pay for verified views', false, false, true],
  ['Your time each week', '10+ hrs', '3–5 hrs', '~0 hrs'],
];

function Cell({ v, hi }: { v: boolean | string; hi?: boolean }) {
  if (v === true) return <Check size={20} color="var(--accent)" />;
  if (v === false) return <X size={18} color="var(--text-muted)" />;
  return <span style={{ fontWeight: hi ? 700 : 500, color: hi ? '#fff' : 'var(--text-secondary)' }}>{v}</span>;
}

export default function Compare() {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container" style={{ maxWidth: 1040 }}>
        <div className="section-header">
          <span className="section-tag">Why Clipfolio</span>
          <RevealWords as="h2" text="One editor can't *out-post* a network." />
        </div>
        <FadeUp>
          <div className="card" style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 640 }}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'left', padding: 20 }} />
                  {['Doing it yourself', 'Hiring an editor', 'Clipfolio'].map((h, i) => (
                    <th key={h} style={{ padding: 20, textAlign: 'center', fontFamily: 'var(--font-heading)', fontSize: '1.05rem', color: i === 2 ? '#060608' : 'var(--text-secondary)', background: i === 2 ? 'var(--accent)' : 'transparent', borderRadius: i === 2 ? '16px 16px 0 0' : 0 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r, k) => (
                  <motion.tr key={r[0]} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: k * 0.06 }} style={{ borderTop: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '18px 20px', fontWeight: 600 }}>{r[0]}</td>
                    <td style={{ padding: 18, textAlign: 'center' }}><div style={{ display: 'grid', placeItems: 'center' }}><Cell v={r[1]} /></div></td>
                    <td style={{ padding: 18, textAlign: 'center' }}><div style={{ display: 'grid', placeItems: 'center' }}><Cell v={r[2]} /></div></td>
                    <td style={{ padding: 18, textAlign: 'center', background: 'rgba(212,255,0,0.06)' }}><div style={{ display: 'grid', placeItems: 'center' }}><Cell v={r[3]} hi /></div></td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
