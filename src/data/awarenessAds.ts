export type AwarenessMediaType = 'print' | 'video' | 'poster';

export interface AwarenessAd {
  id: string;
  title: string;
  theme: string;
  mediaType: AwarenessMediaType;
  year?: number;
  description: string;
  sourceUrl: string;
}

export interface OfficialSource {
  label: string;
  url: string;
}

// Entries must only be added with a verified official sourceUrl
// (e.g. a page on a Government of India domain). Do not add unverified items.
export const AWARENESS_ADS: AwarenessAd[] = [];

export const OFFICIAL_SOURCES: OfficialSource[] = [
  { label: 'Jago Grahak Jago', url: 'https://jagograhakjago.gov.in' },
  { label: 'Department of Consumer Affairs', url: 'https://consumeraffairs.gov.in' },
  { label: 'National Consumer Helpline', url: 'https://consumerhelpline.gov.in' },
];

export const THEMES: string[] = [
  'Consumer Rights',
  'Dark Patterns',
  'Misleading Advertisements',
  'Product Safety',
  'Grievance Redressal',
];
