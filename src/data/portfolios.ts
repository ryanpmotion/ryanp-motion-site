export interface VideoItem {
  slug: string;
  title: string;
  videoSrc: string;
  posterSrc: string;
  formatLabel: string;
  conceptTag: string;
  aspect: '16/9' | '9/16';
}

export interface PortfolioConfig {
  id: 'saas' | 'local';
  pageTitle: string;
  eyebrow: string;
  headline: string;
  subcopy: string;
  tickerItems: string[];
  workSectionLabel: string;
  workAspect: '16/9' | '9/16';
  videos: VideoItem[];
  pricing: {
    sectionLabel: string;
    price: string;
    cadence: string;
    offerTitle: string;
    turnaround: string;
    summary: string;
    deliverables: { label: string; detail: string }[];
  };
  contactEmail: string;
  footerMeta: string;
}

export const saasPortfolio: PortfolioConfig = {
  id: 'saas',
  pageTitle: 'RyanP Motion — Launch videos built like software.',
  eyebrow: 'B2B SaaS & AI Launch Trailers',
  headline: 'Launch videos built like software.',
  subcopy:
    '20–30 second product launch and feature trailers for early-stage software and AI teams. Crisp UI motion, real product context, and clean sound design—delivered in 3 to 5 business days.',
  tickerItems: [
    'Remotion',
    '16:9 Widescreen',
    'Kinetic UI Motion',
    'Sound Design',
    '3–5 Day Turnaround',
    'Frame.io Review',
  ],
  workSectionLabel: 'Selected Work',
  workAspect: '16/9',
  videos: [
    {
      slug: 'gradon',
      title: 'Gradon — 20s Launch Trailer',
      videoSrc: '/videos/gradon.mp4',
      posterSrc: '/posters/gradon.jpg',
      formatLabel: '16:9',
      conceptTag: 'Spec Concept',
      aspect: '16/9',
    },
    {
      slug: 'localhero',
      title: 'Localhero.ai',
      videoSrc: '/videos/localhero.mp4',
      posterSrc: '/posters/localhero.jpg',
      formatLabel: '16:9 Widescreen',
      conceptTag: 'Spec Concept',
      aspect: '16/9',
    },
    {
      slug: 'lightfield',
      title: 'Lightfield',
      videoSrc: '/videos/lightfield.mp4',
      posterSrc: '/posters/lightfield.jpg',
      formatLabel: '16:9 Widescreen',
      conceptTag: 'Spec Concept',
      aspect: '16/9',
    },
    {
      slug: 'graphide',
      title: 'Graphide',
      videoSrc: '/videos/graphide.mp4',
      posterSrc: '/posters/graphide.jpg',
      formatLabel: '16:9 Widescreen',
      conceptTag: 'Spec Concept',
      aspect: '16/9',
    },
  ],
  pricing: {
    sectionLabel: 'Scope & Pricing',
    price: '$500',
    cadence: 'flat',
    offerTitle: 'Standalone Launch or Feature Trailer',
    turnaround: '3–5 business days',
    summary:
      'Fixed-scope production built for launch days, changelog drops, and seed-stage product pages.',
    deliverables: [
      { label: 'Format', detail: '20–30 second 16:9 widescreen master (4K / 1080p)' },
      { label: 'Creative', detail: 'Script, pacing beat sheet, and product UI recreation' },
      { label: 'Audio', detail: 'Voiceover and custom sound design' },
      { label: 'Motion', detail: 'Kinetic UI & typographic motion graphics' },
      { label: 'Review', detail: '2 revision rounds via Frame.io review link' },
    ],
  },
  contactEmail: 'ryanpmotion@gmail.com',
  footerMeta: 'Product Launch & Feature Trailers',
};

export const localPortfolio: PortfolioConfig = {
  id: 'local',
  pageTitle: 'RyanP Motion — Short-form video ads for local businesses.',
  eyebrow: 'Northern Virginia · Short-Form Video',
  headline: 'Short-form video ads for local businesses.',
  subcopy:
    '9:16 Reels and ad creative built around your real work, customer reviews, and clear offers.',
  tickerItems: [
    '9:16 Vertical Reels',
    'Real Shop Footage',
    'Voiceover & Captions',
    '3–5 Day Turnaround',
    'No Retainer Required',
  ],
  workSectionLabel: 'Selected Work',
  workAspect: '9/16',
  videos: [
    {
      slug: 'shire-auto-spa',
      title: 'The Shire Auto Spa',
      videoSrc: '/videos/shire-auto-spa.mp4',
      posterSrc: '/posters/shire-auto-spa.jpg',
      formatLabel: '9:16 Reel',
      conceptTag: 'Spec Concept',
      aspect: '9/16',
    },
    {
      slug: 'nm-aesthetics',
      title: 'NM Aesthetics',
      videoSrc: '/videos/nm-aesthetics.mp4',
      posterSrc: '/posters/nm-aesthetics.jpg',
      formatLabel: '9:16 Reel',
      conceptTag: 'Spec Concept',
      aspect: '9/16',
    },
    {
      slug: 'skyline-customs',
      title: 'Skyline Customs',
      videoSrc: '/videos/skyline-customs.mp4',
      posterSrc: '/posters/skyline-customs.jpg',
      formatLabel: '9:16 Reel',
      conceptTag: 'Spec Concept',
      aspect: '9/16',
    },
    {
      slug: 'fairfax-shine',
      title: 'Fairfax Shine',
      videoSrc: '/videos/fairfax-shine.mp4',
      posterSrc: '/posters/fairfax-shine.jpg',
      formatLabel: '9:16 Reel',
      conceptTag: 'Spec Concept',
      aspect: '9/16',
    },
  ],
  pricing: {
    sectionLabel: 'Scope & Pricing',
    price: '$350',
    cadence: 'flat',
    offerTitle: '3-Reel Local Pilot Pack',
    turnaround: '3–5 business days',
    summary:
      'Built from your existing photos, clips, and Google reviews—ready to run on Reels, Shorts, and local Meta ads.',
    deliverables: [
      { label: 'Deliverables', detail: 'Three 20–30 second 9:16 vertical video ads' },
      { label: 'Copy', detail: 'Hook-driven script and direct-response offer framing' },
      { label: 'Audio & Type', detail: 'Clean voiceover and mobile-safe burned-in captions' },
      { label: 'Turnaround', detail: 'Delivered in 3–5 business days' },
      { label: 'Terms', detail: 'One-time flat rate — no retainer required' },
    ],
  },
  contactEmail: 'ryanpmotion@gmail.com',
  footerMeta: 'Northern Virginia · Local Ad Creative',
};
