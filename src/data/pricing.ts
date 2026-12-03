export interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  price: string;
  period: string;
  description: string;
  popular?: boolean;
  features: string[];
  ctaText: string;
  turnaround: string;
  platforms: string;
  volume: string;
}

export const pricingTiers: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter Sprint',
    badge: 'Campaign Sprint',
    price: '$1K – $2K',
    period: '/ campaign',
    description: 'Perfect for testing short-form campaign distribution on a new podcast series or keynote event.',
    volume: '15–20 Viral Clips / campaign',
    turnaround: '48-72h initial batch delivery',
    platforms: '1–2 Platforms (TikTok + Reels)',
    features: [
      '15–20 viral-ready short-form clips per campaign',
      'Dynamic styled kinetic typography & subtitles',
      'Multi-platform posting to 1–2 channels',
      'Audio stem cleanup & noise normalization',
      'Comprehensive campaign distribution report',
      'Dedicated campaign delivery sprint (2–3 weeks)',
      '1 round of revisions per clip batch'
    ],
    ctaText: 'Start Campaign'
  },
  {
    id: 'growth',
    name: 'Growth Launch',
    badge: 'Most Popular',
    popular: true,
    price: '$2K – $5K',
    period: '/ campaign',
    description: 'Our flagship multi-week campaign accelerator designed to flood TikTok, Reels, and Shorts with high-retention clips.',
    volume: '30–45 High-Impact Clips / campaign',
    turnaround: '24-48h turnaround per batch',
    platforms: 'All 3 Platforms (TikTok, Reels, Shorts)',
    features: [
      '30–45 high-impact viral clips across the campaign',
      'Multi-platform posting to TikTok, Reels & Shorts',
      'Dedicated lead video editor for consistent style',
      'Viral hook testing & 3 alternative thumbnail frames',
      'Trending sound matching & native audio optimization',
      'Sound design, custom b-roll, & visual punch-ins',
      'Mid-campaign performance audit & hook refinement',
      'Fast 24-48 hour turnaround guarantee',
      'Unlimited revisions within reason'
    ],
    ctaText: 'Start Campaign'
  },
  {
    id: 'scale',
    name: 'Scale Omnipresence',
    badge: 'Maximum Reach',
    price: '$5K – $15K+',
    period: '/ campaign',
    description: 'Full-scale content takeover campaign for major podcast seasons, product launches, and high-profile media creators.',
    volume: '60–120+ Omnichannel Clips / campaign',
    turnaround: 'Priority 24h turnaround',
    platforms: 'Omnichannel (All Platforms + X/LinkedIn)',
    features: [
      '60–120+ high-volume clips for season-wide dominance',
      'Full account management & scheduled native distribution',
      'Dedicated senior strategist & creative pod',
      'Custom bespoke motion graphics & branded asset kits',
      'A/B tested hooks, descriptions, and tag architecture',
      'Priority 24-hour turnaround on breaking topics',
      'Private Slack / WhatsApp channel with direct access',
      'Full campaign ROI attribution & conversion reporting'
    ],
    ctaText: 'Start Campaign'
  }
];
