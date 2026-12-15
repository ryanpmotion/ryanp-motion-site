export interface VideoItem {
  slug: string;
  title: string;
  videoSrc: string;
  posterSrc: string;
  specBadge: string;
  conceptTag: string;
  aspect: '16/9' | '9/16';
}

export const CONTACT_EMAIL = 'ryan@ryanpmotion.com';

export const saasVideos: VideoItem[] = [
  {
    slug: 'gradon',
    title: 'Gradon',
    videoSrc: '/videos/gradon.mp4',
    posterSrc: '/posters/gradon.jpg',
    specBadge: '20S · 3D',
    conceptTag: '16:9 · Spec Concept',
    aspect: '16/9',
  },
  {
    slug: 'caveman',
    title: 'Caveman',
    videoSrc: '/videos/caveman.mp4',
    posterSrc: '/posters/caveman.jpg',
    specBadge: '20S · 3D',
    conceptTag: '16:9 · Spec Concept',
    aspect: '16/9',
  },
  {
    slug: 'localhero',
    title: 'Localhero.ai',
    videoSrc: '/videos/localhero.mp4',
    posterSrc: '/posters/localhero.jpg',
    specBadge: '20S · VO',
    conceptTag: '16:9 · Spec Concept',
    aspect: '16/9',
  },
  {
    slug: 'lightfield',
    title: 'Lightfield',
    videoSrc: '/videos/lightfield.mp4',
    posterSrc: '/posters/lightfield.jpg',
    specBadge: '19S · VO',
    conceptTag: '16:9 · Spec Concept',
    aspect: '16/9',
  },
];

export const localVideos: VideoItem[] = [
  {
    slug: 'shire-auto-spa',
    title: 'The Shire Auto Spa',
    videoSrc: '/videos/shire-auto-spa.mp4',
    posterSrc: '/posters/shire-auto-spa.jpg',
    specBadge: '19S · 9:16 · 5.0★',
    conceptTag: 'Spec Concept',
    aspect: '9/16',
  },
  {
    slug: 'ez-roofing',
    title: 'Ez Roofing & Gutters',
    videoSrc: '/videos/ez-roofing.mp4',
    posterSrc: '/posters/ez-roofing.jpg',
    specBadge: '20S · 9:16 · 5.0★',
    conceptTag: 'Spec Concept',
    aspect: '9/16',
  },
  {
    slug: 'made-med-spa',
    title: 'MADE Med Spa',
    videoSrc: '/videos/made-med-spa.mp4',
    posterSrc: '/posters/made-med-spa.jpg',
    specBadge: '20S · 9:16 · 5.0★',
    conceptTag: 'Spec Concept',
    aspect: '9/16',
  },
  {
    slug: 'nm-aesthetics',
    title: 'NM Aesthetics',
    videoSrc: '/videos/nm-aesthetics.mp4',
    posterSrc: '/posters/nm-aesthetics.jpg',
    specBadge: '20S · 9:16 · 5.0★',
    conceptTag: 'Spec Concept',
    aspect: '9/16',
  },
];
