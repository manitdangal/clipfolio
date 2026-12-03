export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  handle: string;
  niche: string;
  stat: string;
  statLabel: string;
  quote: string;
  avatarBg: string;
}

export const testimonialsData: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Marcus Vance',
    role: 'Host, The Founder Sprint',
    handle: '@marcusvance',
    niche: 'Business & Tech',
    stat: '4.8M+',
    statLabel: 'Shorts Views in 60 Days',
    quote: 'Before Clipfolio, our full-length episodes were getting 800 listens and zero social discovery. Within two months of Clipfolio taking over our clipping, three clips crossed 1M views, and our Spotify listenership tripled without us recording a single extra minute.',
    avatarBg: '#2563EB'
  },
  {
    id: 'test-2',
    name: 'Elena Rostova',
    role: 'Creator & Comedian',
    handle: '@elenarostova',
    niche: 'Comedy & Culture',
    stat: '12.4M',
    statLabel: 'Total Views Generated',
    quote: 'Most editors butcher comedy timing by cutting too early or adding cheesy memes. Clipfolio understands rhythm, facial expressions, and hook psychology. My TikTok grew from 14k to over 180k followers in less than 90 days. Absolute game changer.',
    avatarBg: '#9333EA'
  },
  {
    id: 'test-3',
    name: 'Dr. David Chen',
    role: 'Host, Mind & Motion Pod',
    handle: '@drdavidchen',
    niche: 'Health & Science',
    stat: '+340%',
    statLabel: 'Inbound Newsletter Growth',
    quote: 'They turn dense neuroscience discussions into 40-second viral masterclasses with surgical precision. The 9:16 phone framing, kinetic typography, and multi-platform posting save my team 30+ hours every single week.',
    avatarBg: '#059669'
  }
];

export const resultsStripData = [
  { metric: '10.2M', label: 'First Month Reach', growth: '+850% vs baseline' },
  { metric: '48.6M', label: 'Total Views Delivered', growth: 'Across all creator partners' },
  { metric: '71.4%', label: 'Avg. Retention Rate', growth: 'Top-quartile short-form tier' },
  { metric: '24-48h', label: 'Turnaround Speed', growth: 'Raw audio to scheduled clip' }
];
