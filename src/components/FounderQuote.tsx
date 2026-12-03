'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, type MotionValue } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Magnetic, EASE } from './fx';

// *word* = highlighted in accent
const QUOTE =
  "Most creators don't have a content problem. They have a *distribution* problem. The line that could change someone's life is already in your episode. It's just buried at *minute* *47*, where nobody gets to it. My job is to dig it out and put it in front of *millions.* If we can't make your content travel, you don't pay.";

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const hl = word.startsWith('*');
  const clean = word.replace(/\*/g, '');
  const opacity = useTransform(progress, range, [0.12, 1]);
  const y = useTransform(progress, range, [14, 0]);
  const blur = useTransform(progress, range, ['blur(6px)', 'blur(0px)']);
  return (
    <motion.span style={{ opacity, y, filter: blur, display: 'inline-block', marginRight: '0.26em', color: hl ? 'var(--accent)' : undefined, fontStyle: hl ? 'italic' : undefined }}>
      {clean}
    </motion.span>
  );
}

export default function FounderQuote() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  const words = QUOTE.split(' ');
  const start = 0.08;
  const end = 0.7;
  const step = (end - start) / words.length;

  const markY = useTransform(p, [0, 1], ['-20%', '30%']);
  const markRotate = useTransform(p, [0, 1], [-8, 6]);
  const glow = useTransform(p, [0, 0.5, 1], [0.2, 0.7, 0.35]);
  const sign = useTransform(p, [0.7, 0.86], [0, 1]);
  const signFill = useTransform(p, [0.83, 0.9], [0, 1]);
  const dash = useTransform(sign, [0, 1], [600, 0]);
  const metaOpacity = useTransform(p, [0.72, 0.8], [0, 1]);
  const metaY = useTransform(p, [0.72, 0.8], [24, 0]);
  const ctaOpacity = useTransform(p, [0.86, 0.93], [0, 1]);
  const ctaY = useTransform(p, [0.86, 0.93], [24, 0]);

  return (
    <section ref={ref} aria-label="A note from our founder" style={{ position: 'relative', height: '300vh' }}>
      <div style={{ position: 'sticky', top: 0, height: '100svh', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
        {/* ambient glow */}
        <motion.div aria-hidden style={{ position: 'absolute', left: '50%', top: '50%', width: '90vw', height: '70vh', translateX: '-50%', translateY: '-50%', background: 'radial-gradient(closest-side, rgba(212,255,0,0.16), transparent 70%)', filter: 'blur(50px)', opacity: glow }} />

        {/* giant quote mark */}
        <motion.svg aria-hidden viewBox="0 0 100 80" style={{ position: 'absolute', left: 'max(2vw, calc((100vw - 1280px) / 2 - 40px))', top: '8%', width: 'clamp(140px, 22vw, 340px)', y: markY, rotate: markRotate, opacity: 0.12 }}>
          <path fill="var(--accent)" d="M0 80V48C0 21 13 5 40 0l4 10C30 15 23 25 22 38h20v42H0zm56 0V48C56 21 69 5 96 0l4 10c-14 5-21 15-22 28h20v42H56z" />
        </motion.svg>

        <div className="container" style={{ position: 'relative', maxWidth: 1080 }}>
          <motion.span initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }} className="eyebrow">
            A note from the founder
          </motion.span>

          <blockquote style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 'clamp(1.6rem, 3.6vw, 3.3rem)', lineHeight: 1.18, letterSpacing: '-0.03em', margin: '6px 0 0' }}>
            {words.map((w, i) => (
              <Word key={i} word={w} progress={p} range={[start + i * step, start + (i + 1) * step + 0.02]} />
            ))}
          </blockquote>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 28, flexWrap: 'wrap', marginTop: 'clamp(28px, 5vh, 52px)' }}>
            <motion.figcaption style={{ display: 'flex', alignItems: 'center', gap: 18, opacity: metaOpacity, y: metaY }}>
              {/* monogram with orbiting text */}
              <div style={{ position: 'relative', width: 76, height: 76, flexShrink: 0 }}>
                <motion.svg viewBox="0 0 100 100" animate={{ rotate: 360 }} transition={{ duration: 14, repeat: Infinity, ease: 'linear' }} style={{ position: 'absolute', inset: 0 }} aria-hidden>
                  <defs><path id="orbit" d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" /></defs>
                  <text fontSize="10.5" fontWeight="700" letterSpacing="2.4" fill="var(--text-muted)" fontFamily="var(--font-mono)">
                    <textPath href="#orbit">FOUNDER • CLIPFOLIO • FOUNDER • CLIPFOLIO •</textPath>
                  </text>
                </motion.svg>
                <div style={{ position: 'absolute', inset: 18, borderRadius: 99, background: 'var(--accent)', color: '#060608', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 20 }}>M</div>
              </div>
              <div>
                {/* hand-drawn signature */}
                <svg viewBox="0 0 220 64" style={{ width: 170, height: 50, display: 'block', overflow: 'visible' }} aria-label="Manit">
                  <motion.text x="2" y="48" fontFamily="var(--font-sign)" fontSize="56" fill="var(--text-primary)" stroke="var(--text-primary)" strokeWidth="0.8"
                    style={{ fillOpacity: signFill, strokeDasharray: 600, strokeDashoffset: dash }}>
                    Manit
                  </motion.text>
                </svg>
                <div style={{ fontWeight: 700 }}>Manit</div>
                <div className="mono" style={{ fontSize: 12, color: 'var(--text-muted)' }}>Founder, Clipfolio · 87M+ views delivered</div>
                <a href="mailto:iam@manitdangal.com.np" className="mono" style={{ fontSize: 12, color: 'var(--accent)' }}>iam@manitdangal.com.np</a>
              </div>
            </motion.figcaption>

            <motion.div style={{ opacity: ctaOpacity, y: ctaY }}>
              <Magnetic>
                <a href="mailto:iam@manitdangal.com.np?subject=Clipfolio%20-%20Let%27s%20talk" className="btn btn-primary" data-cursor="email" style={{ padding: '18px 30px', fontSize: '1.05rem' }}>
                  Talk to Manit directly <ArrowRight size={18} />
                </a>
              </Magnetic>
            </motion.div>
          </div>
        </div>

        {/* progress rail */}
        <div aria-hidden style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 2, background: 'rgba(255,255,255,0.06)' }}>
          <motion.div style={{ height: '100%', background: 'var(--accent)', scaleX: p, transformOrigin: '0 50%' }} />
        </div>
      </div>
    </section>
  );
}
