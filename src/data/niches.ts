export interface NicheInfo {
  id: string;
  name: string;
  tagline: string;
  hookStyle: string;
  approach: string;
  idealLength: string;
  pacing: string;
  targetMetrics: string;
  exampleTopics: string[];
  ctaText: string;
}

export const nichesData: NicheInfo[] = [
  {
    id: 'podcasts',
    name: 'Podcasts',
    tagline: 'Turn Your 60-Minute Podcast Into Your Most Viral Reels',
    hookStyle: 'Contrarian Question or Shocking Revelation in First 2.5s',
    approach: 'Long-form podcast episodes are our birthplace. We isolate the single highest-voltage 30–50 second insight from your full video episode, sync clean audio with studio-grade levels, add kinetic word-by-word animated captions, and reframe every cut for 9:16 so nothing feels cropped or lost.',
    idealLength: '35–55 seconds',
    pacing: 'High cadence, punch cuts on key words',
    targetMetrics: '65%+ Completion Rate & High Save Ratio',
    exampleTopics: ['Unpopular industry truths', 'Raw vulnerable confessions', 'Behind-the-scenes breakdowns'],
    ctaText: 'Deploy Podcasts Clipping Strategy →'
  },
  {
    id: 'music',
    name: 'Music',
    tagline: 'Turn Full Tracks Into Shareable Sound Moments',
    hookStyle: 'Best 15 Seconds of the Song First — No Slow Build',
    approach: 'We isolate the hook, drop, or most quotable lyric from your track and build clips around the exact moment listeners screenshot and share. Clean audio sync, trend-aware captioning, and visual pacing built for sound-on platforms.',
    idealLength: '15–30 seconds',
    pacing: 'Beat-synced cuts, visual hits on downbeats',
    targetMetrics: 'High Replay Rate & Audio Save/Use Count',
    exampleTopics: ['Hook/drop moment', 'Studio session BTS', 'Lyric reveal'],
    ctaText: 'Deploy Music Clipping Strategy →'
  },
  {
    id: 'business-finance',
    name: 'Business & Finance',
    tagline: 'Turn Expert Insight Into Authority Clips',
    hookStyle: 'Bold Claim or Number in First 2 Seconds',
    approach: 'We extract the single counterintuitive take or number that stops a scroll, frame it as a credibility hook, and layer in data-callout captions that make expertise feel instantly shareable.',
    idealLength: '40–60 seconds',
    pacing: 'Measured pacing, hold on key data points',
    targetMetrics: 'High Watch Time & Comment Debate Rate',
    exampleTopics: ['Contrarian takes', 'Market predictions', 'Framework breakdowns'],
    ctaText: 'Deploy Business Clipping Strategy →'
  },
  {
    id: 'comedy',
    name: 'Comedy',
    tagline: 'Turn the Bit Into the Best 20 Seconds Online',
    hookStyle: 'Setup in First Line, Punchline Before Second 10',
    approach: "We find the exact punchline setup-to-payoff window, trim every second of dead air, and caption for the joke's timing — not just the dialogue.",
    idealLength: '15–35 seconds',
    pacing: 'Tight cuts, zero dead air',
    targetMetrics: 'High Rewatch Rate & Share-to-Friend Rate',
    exampleTopics: ['Crowd-work moments', 'Callback jokes', 'Reaction bits'],
    ctaText: 'Deploy Comedy Clipping Strategy →'
  },
  {
    id: 'health-fitness',
    name: 'Health & Fitness',
    tagline: 'Turn Long-Form Advice Into Actionable Clips',
    hookStyle: 'Myth vs. Truth or Before/After in First 3s',
    approach: 'We pull the single tip, myth-bust, or transformation moment viewers actually act on, and structure it so the payoff lands before the drop-off window.',
    idealLength: '30–50 seconds',
    pacing: 'Punchy cuts on transitions and demonstrations',
    targetMetrics: 'High Save Rate & Profile Click-Through',
    exampleTopics: ['Myth-busting', 'Quick tips', 'Transformation reveals'],
    ctaText: 'Deploy Fitness Clipping Strategy →'
  },
  {
    id: 'gaming',
    name: 'Gaming',
    tagline: 'Turn Clutch Moments Into Endless Highlights',
    hookStyle: 'Cold Open on the Clutch Moment, Context After',
    approach: 'We isolate the play, reaction, or comeback that made chat explode, sync commentary to the action beat-for-beat, and caption for viewers watching muted.',
    idealLength: '20–45 seconds',
    pacing: 'Fast cuts synced to gameplay peaks',
    targetMetrics: 'High Completion Rate & Clip-Share Rate',
    exampleTopics: ['Clutch plays', 'Rage/hype reactions', 'Funny fails'],
    ctaText: 'Deploy Gaming Clipping Strategy →'
  },
  {
    id: 'true-crime',
    name: 'True Crime',
    tagline: 'Turn the Twist Into an Unmissable Hook',
    hookStyle: 'Shocking Detail First, Timeline Second',
    approach: "We find the detail that recontextualizes everything, open on it, and pace the reveal so viewers can't look away before the full story lands.",
    idealLength: '45–75 seconds',
    pacing: 'Slow build, sharp cut on the twist',
    targetMetrics: 'High Watch Time & Series Follow Rate',
    exampleTopics: ['Unsolved twists', 'Evidence breakdowns', 'Victim/suspect reveals'],
    ctaText: 'Deploy True Crime Clipping Strategy →'
  },
  {
    id: 'education',
    name: 'Education',
    tagline: 'Turn Dense Topics Into Instantly Clear Clips',
    hookStyle: 'Question Most People Get Wrong, Then Answer',
    approach: 'We isolate the single concept that reframes a topic, simplify the language without losing accuracy, and caption key terms so the clip teaches even on mute.',
    idealLength: '40–60 seconds',
    pacing: 'Steady pacing, visual emphasis on key terms',
    targetMetrics: 'High Save Rate & Rewatch-to-Learn Rate',
    exampleTopics: ['Common misconceptions', 'Explainer breakdowns', '"Did you know" facts'],
    ctaText: 'Deploy Education Clipping Strategy →'
  },
  {
    id: 'tech',
    name: 'Tech',
    tagline: 'Turn Technical Breakdowns Into Viral Explainers',
    hookStyle: '"This Changes Everything" or Spec/Result Shock Open',
    approach: 'We extract the feature, exploit, or insight that changes how viewers see a product, and pace the reveal so even non-technical audiences stay hooked.',
    idealLength: '30–55 seconds',
    pacing: 'Brisk cuts, screen-capture emphasis',
    targetMetrics: 'High Completion Rate & Link-Click Rate',
    exampleTopics: ['Product reveals', 'Hidden features', 'Hot takes on releases'],
    ctaText: 'Deploy Tech Clipping Strategy →'
  },
  {
    id: 'faith-based',
    name: 'Faith-Based',
    tagline: 'Turn Sermons Into Shareable Moments of Clarity',
    hookStyle: 'Relatable Struggle Opens, Scripture Answers',
    approach: 'We isolate the single message or verse breakdown that resonates widest, preserve tone and reverence, and caption for reflection, not just information.',
    idealLength: '45–70 seconds',
    pacing: 'Slower, deliberate pacing — no rushed cuts',
    targetMetrics: 'High Save Rate & Share-to-Group Rate',
    exampleTopics: ['Sermon highlights', 'Verse breakdowns', 'Personal testimony moments'],
    ctaText: 'Deploy Faith-Based Clipping Strategy →'
  },
  {
    id: 'other',
    name: 'Other / Custom Niche',
    tagline: 'A Retention Playbook Built Around Your Content',
    hookStyle: 'Determined on Strategy Call',
    approach: "Every niche has its own hook psychology and pacing rules. On your strategy call, we'll build a custom blueprint — ideal duration, hook framework, and topic archetypes — specific to your audience and content.",
    idealLength: 'Custom — based on content type',
    pacing: 'Custom — based on platform and audience',
    targetMetrics: 'Defined per campaign goals',
    exampleTopics: ['Built collaboratively with you'],
    ctaText: 'Book a Custom Strategy Call →'
  }
];
