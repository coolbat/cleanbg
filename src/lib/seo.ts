import { envConfigs } from '@/config';
import { baseLocale, locales, localizeUrl } from '@/paraglide/runtime.js';

export function appOrigin(): string {
  return envConfigs.app_url.replace(/\/$/, '');
}

export function ogImageUrl(): string {
  return `${appOrigin()}/og.png`;
}

export function shareMeta(title: string, description: string, url: string) {
  const image = ogImageUrl();
  return [
    { title },
    { name: 'description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: envConfigs.app_name },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: url },
    { property: 'og:image', content: image },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: image },
  ];
}

/**
 * hreflang links (including x-default) for a site path such as `/blog`.
 * Pass `available` when only some locales have their own copy of the page
 * (e.g. a blog post written in two languages); other locales are left out
 * so search engines are not pointed at an English fallback.
 */
export function localeAlternateLinks(path: string, available?: readonly string[]) {
  const origin = appOrigin();
  const hrefFor = (locale: (typeof locales)[number]) =>
    localizeUrl(`${origin}${path || '/'}`, { locale }).href;
  const targets = available ? locales.filter((loc) => available.includes(loc)) : locales;
  if (targets.length < 2) return [];
  return [
    ...targets.map((loc) => ({
      rel: 'alternate' as const,
      hrefLang: loc,
      href: hrefFor(loc),
    })),
    {
      rel: 'alternate' as const,
      hrefLang: 'x-default',
      href: hrefFor(baseLocale),
    },
  ];
}

/** Canonical URL of `path` in `locale`. */
export function localizedUrl(path: string, locale: string): string {
  return localizeUrl(`${appOrigin()}${path || '/'}`, {
    locale: locale as (typeof locales)[number],
  }).href;
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function organizationJsonLd() {
  return {
    '@type': 'Organization',
    name: envConfigs.app_name,
    url: `${appOrigin()}/`,
    logo: `${appOrigin()}/icon-512.png`,
  };
}
