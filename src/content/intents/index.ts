import { de } from './de';
import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import { id } from './id';
import { ja } from './ja';
import { pt } from './pt';
import { zh } from './zh';
import {
  INTENT_IDS,
  type IntentBundle,
  type IntentId,
  type IntentPageCopy,
} from './types';

export * from './types';

/**
 * Landing-page copy per locale. Each locale is written from that market's
 * own search terms (see docs/i18n-keywords.md), not translated line by line,
 * so titles and H1s differ between languages on purpose.
 */
const BUNDLES: Record<string, IntentBundle> = {
  en,
  zh,
  es,
  pt,
  de,
  fr,
  ja,
  id,
};

/** Locales with their own landing-page copy (hreflang / sitemap targets). */
export const INTENT_LOCALES: readonly string[] = Object.keys(BUNDLES);

function bundle(locale: string): IntentBundle {
  return BUNDLES[locale] ?? en;
}

export function getIntent(id: IntentId, locale: string): IntentPageCopy {
  return bundle(locale).pages[id];
}

export function intentChrome(locale: string) {
  const { fitHeading, notFitHeading, relatedHeading, faqHeading, homeLabel, howToSteps } =
    bundle(locale);
  return { fitHeading, notFitHeading, relatedHeading, faqHeading, homeLabel, howToSteps };
}

export function intentLinks(locale: string): { href: string; label: string; id: IntentId }[] {
  const pages = bundle(locale).pages;
  return INTENT_IDS.map((id) => ({
    id,
    href: pages[id].path,
    label: pages[id].navLabel,
  }));
}
