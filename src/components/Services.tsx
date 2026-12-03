'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Scissors, Share2, ShieldCheck, BarChart3, UserCog, Zap } from 'lucide-react';
import { FadeUp, RevealWords, spotlightMove } from './fx';

function Network() {
  // animated clipper network: hub + nodes with packets travelling outwards
  const nodes = Array.from({ length: 10 }).map((_, i) => {
    const a = (i / 10) * Math.PI * 2;
    return { x: Math.round((50 + Math.cos(a) * 38) * 100) / 100, y: Math.round((50 + Math.sin(a) * 38) * 100) / 100 };
  });
  return (
    <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%' }} aria-hidden>
      {nodes.map((n, i) => (
        <g key={i}>
          <line x1="50" y1="50" x2={n.x} y2={n.y} stroke="rgba(255,255,255,0.12)" strokeWidth="0.4" />
          <motion.circle r="1.1" fill="var(--accent)" initial={{ cx: 50, cy: 50, opacity: 0 }} animate={{ cx: [50, n.x], cy: [50, n.y], opacity: [0, 1, 0] }} transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.18, ease: 'easeOut' }} />
          <motion.circle cx={n.x} cy={n.y} r="3" fill="#17171e" stroke="rgba(212,255,0,0.6)" strokeWidth="0.5" animate={{ scale: [1, 1.25, 1] }} transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.18 + 1.2 }} style={{ transformOrigin: `${n.x}px ${n.y}px` }} />
        </g>
      ))}
      <circle cx="50" cy="50" r="8" fill="var(--accent)" />
      <text x="50" y="52.5" textAnchor="middle" fontSize="7" fontWeight="900" fill="#060608">C</text>
    </svg>
  );
}

function Bars() {
  const hs = [30, 45, 38, 62, 55, 78, 70, 96];
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 110 }} aria-hidden>
      {hs.map((h, i) => (
        <motion.div key={i} initial={{ height: 0 }} whileInView={{ height: `${h}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.2 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
          style={{ flex: 1, borderRadius: 4, background: i === hs.length - 1 ? 'var(--accent)' : 'rgba(255,255,255,0.14)' }} />
      ))}
    </div>
  );
}

const card = (extra: React.CSSProperties = {}): React.CSSProperties => ({ padding: 'clamp(22px, 2.6vw, 34px)', display: 'flex', flexDirection: 'column', gap: 14, minHeight: 260, ...extra });

function Head({ icon: Icon, title, text }: { icon: React.ElementType; title: string; text: string }) {
  return (
    <>
      <span style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--accent-dim)', color: 'var(--accent)', display: 'grid', placeItems: 'center' }}><Icon size={22} /></span>
      <h3 style={{ fontSize: 'clamp(1.4rem, 2.2vw, 1.9rem)' }}>{title}</h3>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem' }}>{text}</p>
    </>
  );
}

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">What we do</span>
          <RevealWords as="h2" text="One recording. *Hundreds* of clips. Every feed." />
          <FadeUp delay={0.2}><p>You don&apos;t hire editors, manage clippers, or chase fake views. We run the whole machine end to end.</p></FadeUp>
        </div>

        <div className="bento" style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(6, 1fr)' }}>
          <FadeUp className="card spotlight b-a" style={{ gridColumn: 'span 4', minHeight: 360 }}>
            <div onPointerMove={spotlightMove} style={{ ...card({ height: '100%', justifyContent: 'flex-end' }), position: 'relative' }} data-cursor="">
              <video src="/clips/studio-mic.mp4" poster="/clips/studio-mic.jpg" muted loop autoPlay playsInline style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.4, zIndex: -1 }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 20%, var(--bg-card) 92%)', zIndex: -1 }} />
              <Head icon={Scissors} title="Clip production" text="We pull the moments that matter from your long-form content, then cut hooks, kinetic captions, punch-ins and sound design. Edited by people, not templates." />
            </div>
          </FadeUp>

          <FadeUp className="card spotlight b-b" delay={0.08} style={{ gridColumn: 'span 2' }}>
            <div onPointerMove={spotlightMove} style={card({ height: '100%' })}>
              <div style={{ width: '100%', maxWidth: 200, aspectRatio: '1', margin: '0 auto' }}><Network /></div>
              <Head icon={Share2} title="Clipper network" text="Vetted clippers post natively from their own accounts, so your content reaches feeds you could never hit alone." />
            </div>
          </FadeUp>

          <FadeUp className="card spotlight b-c" style={{ gridColumn: 'span 2' }}>
            <div onPointerMove={spotlightMove} style={card({ height: '100%' })}>
              <Head icon={ShieldCheck} title="Pay for verified views" text="Every view is checked for bots and fraud before a clipper gets paid. Your budget only buys real reach." />
              <div style={{ marginTop: 'auto', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <span className="pill" style={{ color: 'var(--accent)', borderColor: 'var(--border-accent)' }}>✓ Bot-screened</span>
                <span className="pill">✓ Per-view payouts</span>
              </div>
            </div>
          </FadeUp>

          <FadeUp className="card spotlight b-d" delay={0.08} style={{ gridColumn: 'span 2' }}>
            <div onPointerMove={spotlightMove} style={card({ height: '100%' })}>
              <Bars />
              <Head icon={BarChart3} title="Clear reporting" text="Total verified reach, your best clips and where every dollar went, in one plain report." />
            </div>
          </FadeUp>

          <FadeUp className="card spotlight b-e" delay={0.16} style={{ gridColumn: 'span 2' }}>
            <div onPointerMove={spotlightMove} style={card({ height: '100%' })}>
              <Head icon={Zap} title="Live in 48 hours" text="Campaigns launch 3–5 business days after kickoff, and the first clips go live within 48 hours of launch." />
              <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 6, repeat: Infinity, ease: 'linear' }} style={{ width: 44, height: 44, borderRadius: 99, border: '2px solid rgba(255,255,255,0.15)', borderTopColor: 'var(--accent)' }} />
                <span className="mono" style={{ fontSize: 13, color: 'var(--text-secondary)' }}>kickoff → first post</span>
              </div>
            </div>
          </FadeUp>

          <FadeUp className="card spotlight b-f" style={{ gridColumn: 'span 6', minHeight: 0 }}>
            <div onPointerMove={spotlightMove} style={{ ...card({ minHeight: 0 }), flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 24 }}>
              <span style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--accent-dim)', color: 'var(--accent)', display: 'grid', placeItems: 'center' }}><UserCog size={22} /></span>
              <div style={{ flex: '1 1 320px' }}>
                <h3 style={{ fontSize: 'clamp(1.3rem, 2vw, 1.7rem)' }}>A strategist who owns your campaign</h3>
                <p style={{ color: 'var(--text-secondary)' }}>One point of contact who briefs clippers, tests hooks, doubles down on what&apos;s working and cuts what isn&apos;t.</p>
              </div>
              <a href="#book" className="btn btn-secondary">Meet your strategist →</a>
            </div>
          </FadeUp>
        </div>
      </div>
      <style>{`
        @media (max-width: 960px) {
          .bento { grid-template-columns: 1fr 1fr !important; }
          .bento > * { grid-column: span 2 !important; }
          .bento > .b-c, .bento > .b-d { grid-column: span 1 !important; }
        }
        @media (max-width: 620px) { .bento > * { grid-column: span 2 !important; } }
      `}</style>
    </section>
  );
}
