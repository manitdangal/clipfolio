import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Bricolage_Grotesque, Geist, Geist_Mono, Mrs_Saint_Delafield } from 'next/font/google';
import { SmoothScroll, Cursor } from '@/components/fx';

const display = Bricolage_Grotesque({ subsets: ['latin'], weight: ['500', '700', '800'], variable: '--font-display', display: 'swap' });
const sans = Geist({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const sign = Mrs_Saint_Delafield({ subsets: ['latin'], weight: '400', variable: '--font-sign', display: 'swap' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });
import { faqsData } from '@/data/faqs';

export const viewport: Viewport = {
  themeColor: '#060608',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: 'Clipfolio | Viral Short-Form Video Agency for Podcasts, Creators & Brands',
    template: '%s | Clipfolio',
  },
  description:
    'Turn long-form podcasts, videos, and brand content into viral short-form clips across TikTok, Instagram Reels, and YouTube Shorts. 87M+ verified views delivered.',
  keywords: [
    'podcast clipping agency',
    'short form content agency',
    'viral tiktok agency',
    'instagram reels video editor',
    'youtube shorts clippers',
    'content repurposing for podcasters',
    'viral video distribution',
    'podcast marketing service',
    'b2b podcast clippers',
    'Clipfolio',
    'clipfolio agency',
  ],
  authors: [{ name: 'Clipfolio Agency', url: 'https://clipfolio.agency' }],
  creator: 'Clipfolio Agency',
  publisher: 'Clipfolio Agency',
  metadataBase: new URL('https://clipfolio.agency'),
  alternates: {
    canonical: 'https://clipfolio.agency',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  openGraph: {
    title: 'Clipfolio | Turn Your Long-Form Content Into Millions of Views',
    description:
      'We recruit, manage, and scale a network of top-tier video clippers to distribute your podcast and brand across TikTok, Reels, and YouTube Shorts. 87M+ verified views delivered.',
    url: 'https://clipfolio.agency',
    siteName: 'Clipfolio Agency',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Clipfolio | Viral Short-Form Video Agency for Podcasts & Brands',
    description:
      'Turn long-form podcasts and brand content into millions of views on TikTok, Reels, and Shorts. 87M+ verified views delivered.',
    creator: '@clipfolioagency',
    site: '@clipfolioagency',
  },
  category: 'Marketing & Advertising',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLdOrganization = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Clipfolio',
    legalName: 'Clipfolio Agency',
    url: 'https://clipfolio.agency',
    logo: 'https://clipfolio.agency/icon.svg',
    image: 'https://clipfolio.agency/icon.svg',
    description:
      'Premier viral short-form video clipping and distribution agency for podcasts, YouTube creators, and forward-thinking brands.',
    priceRange: '$$ - $$$',
    currenciesAccepted: 'USD',
    paymentAccepted: 'Credit Card, Wire Transfer',
    areaServed: {
      '@type': 'Country',
      name: 'Worldwide',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Clipfolio Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Podcast & Long-Form Video Repurposing',
            description:
              'Extracting viral hooks and editing native 9:16 vertical clips for TikTok, Reels, and Shorts.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Multi-Account Clipper Distribution Network',
            description:
              'Distributing clips across vetted creator accounts to dominate algorithmic feeds.',
          },
        },
      ],
    },
  };

  const jsonLdFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqsData.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable} ${sign.variable}`}>
      <head>
        <link rel="icon" type="image/svg+xml" href="/icon.svg" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrganization) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
        />
      </head>
      <body>
        <SmoothScroll />
        <Cursor />
        <div className="grain" aria-hidden />
        {children}
      </body>
    </html>
  );
}
