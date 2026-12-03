# Clipfolio

Marketing site for Clipfolio, a short-form clipping & distribution agency.

Built with Next.js 15, React 19, Motion (animations) and Lenis (smooth scroll).

## Run locally

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and fill in the lead notification settings (Discord webhook, Formspree/Resend, Google Sheets webhook).

## Content

- `src/data/clips.ts`: sample clips shown on the site. Swap in real client clips when you have permission.
- `src/data/pricing.ts`, `faqs.ts`, `niches.ts`: copy for those sections.
- `src/components/Stats.tsx`: headline numbers. Keep them in line with your real results.

## Footage

Sample stock footage in `public/clips/` is from [Mixkit](https://mixkit.co) and is free for commercial use under the Mixkit License. `own-*.mp4` are Clipfolio's own sample renders.
