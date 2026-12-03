export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const faqsData: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What niches do you work with?',
    answer: 'We work across virtually every vertical — including Podcasts, Business & Finance, Comedy, Health & Fitness, Tech, Gaming, True Crime, Education, Music, and Faith-Based content. While our roots and deepest expertise lie in audio-first and podcast repurposing, our hook frameworks adapt seamlessly to any long-form video.'
  },
  {
    id: 'faq-2',
    question: "What's your turnaround time?",
    answer: 'Most campaigns go live within 3–5 business days of your source content and budget being confirmed. Once live, clippers typically post the first clips within 48 hours, and volume ramps from there depending on your budget size.'
  },
  {
    id: 'faq-3',
    question: 'Do you edit or just post?',
    answer: 'Our network of vetted clippers handles both editing and posting — they cut, caption, and publish natively to their own TikTok, Reels, and Shorts accounts. Clipfolio manages the campaign end-to-end: recruiting clippers, briefing them on your content, verifying views, and screening for fraud before any payout is released.'
  },
  {
    id: 'faq-4',
    question: "What's the minimum commitment?",
    answer: 'Campaigns start at a $1,000–$2,000 funded budget with no long-term contract required. Most clients run on a rolling monthly basis so we can scale spend up as results come in.'
  },
  {
    id: 'faq-5',
    question: 'How do you measure success?',
    answer: 'Every view is verified before it counts toward payout, and every campaign gets a transparent monthly report showing total verified reach, your best-performing clips, and a full spend breakdown — so you always know exactly what your budget produced.'
  },
  {
    id: 'faq-6',
    question: 'Do you work with brands or only individual creators?',
    answer: 'Both. We run campaigns for podcasters and individual creators looking to grow their audience, as well as brands and companies looking to promote content, products, or launches across short-form platforms.'
  }
];
