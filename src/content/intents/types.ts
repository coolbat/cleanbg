import type { ToolPresetId } from '@/features/remover/presets';

export const INTENT_IDS = [
  'remove-bg-alternative',
  'white-background',
  'transparent-png',
  'logo',
  'passport-photo',
  'iphone-heic',
  'for-product-photographers',
  'for-amazon-sellers',
  'for-clothing-sellers',
] as const;

export type IntentId = (typeof INTENT_IDS)[number];

export type IntentFaq = { question: string; answer: string };

/** A small feature table, e.g. CleanBG next to the tool it replaces. */
export type IntentComparison = {
  heading: string;
  /** Header row: first cell labels the row names, then one cell per product. */
  columns: string[];
  rows: { label: string; cells: string[] }[];
  /** Sources / disclaimer under the table. Supports [text](url) links. */
  note?: string;
};

export type IntentPageCopy = {
  id: IntentId;
  path: string;
  preset: ToolPresetId;
  navLabel: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  fit: string;
  notFit: string;
  caution?: string;
  comparison?: IntentComparison;
  /** Extra background colours offered on this page, e.g. red/blue for ID photos. */
  swatches?: { label: string; color: string }[];
  faqs: IntentFaq[];
};

export type IntentBundle = {
  fitHeading: string;
  notFitHeading: string;
  relatedHeading: string;
  faqHeading: string;
  /** Breadcrumb label for the home page. */
  homeLabel: string;
  /** Generic steps for the HowTo structured data on every intent page. */
  howToSteps: string[];
  pages: Record<IntentId, IntentPageCopy>;
};
