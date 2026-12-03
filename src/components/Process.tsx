'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { PhoneCall, FileText, Rocket, LineChart } from 'lucide-react';
import { RevealWords } from './fx';

const STEPS = [
  { icon: PhoneCall, t: 'Strategy call', d: '15 minutes. We look at your content, your goals and your niche, and tell you honestly whether clipping will work for you.', when: 'Day 0' },
  { icon: FileText, t: 'Brief & budget', d: 'You share your long-form content and fund a campaign budget. We write the hook brief and recruit the right clippers.', when: 'Day 1–3' },
  { icon: Rocket, t: 'Clips go live', d: 'Clippers cut, caption and post natively. Volume ramps up as the winning hooks show themselves.', when: 'Day 3–5' },
  { icon: LineChart, t: 'Verify & scale', d: 'Views are verified before payout. You get a clear report and we put more budget behind what works.', when: 'Ongoing' },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const line = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="process" className="section">
      <div className="container" style={{ maxWidth: 1000 }}>
        <div className="section-header">
          <span className="section-tag">Process</span>
          <RevealWords as="h2" text="From call to *clips* in a week." />
        </div>

        <div ref={ref} style={{ position: 'relative', paddingLeft: 'clamp(56px, 8vw, 90px)' }}>
          <div style={{ position: 'absolute', left: 'clamp(22px, 3.4vw, 36px)', top: 8, bottom: 8, width: 2, background: 'rgba(255,255,255,0.08)' }}>
            <motion.div style={{ height: line, width: '100%', background: 'var(--accent)', boxShadow: '0 0 20px var(--accent)' }} />
          </div>

          {STEPS.map((s, i) => (
            <motion.div key={s.t} initial={{ opacity: 0.25, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ margin: '-40% 0px -40% 0px' }} transition={{ duration: 0.6 }}
              style={{ position: 'relative', paddingBottom: i < STEPS.length - 1 ? 'clamp(48px, 8vh, 90px)' : 0 }}>
              <span style={{ position: 'absolute', left: 'calc(-1 * clamp(56px, 8vw, 90px) + clamp(22px, 3.4vw, 36px) - 21px)', top: 0, width: 44, height: 44, borderRadius: 12, background: 'var(--bg-card)', border: '1px solid var(--border-accent)', color: 'var(--accent)', display: 'grid', placeItems: 'center' }}>
                <s.icon size={20} />
              </span>
              <div className="mono" style={{ fontSize: 12, color: 'var(--accent)', marginBottom: 6 }}>STEP {String(i + 1).padStart(2, '0')} · {s.when}</div>
              <h3 style={{ fontSize: 'clamp(1.8rem, 4vw, 3.2rem)', marginBottom: 10 }}>{s.t}</h3>
              <p style={{ color: 'var(--text-secondary)', maxWidth: 560, fontSize: '1.05rem' }}>{s.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
