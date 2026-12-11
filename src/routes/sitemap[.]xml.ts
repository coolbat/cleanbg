import { createFileRoute } from '@tanstack/react-router';

import { envConfigs } from '@/config';
import { INTENT_IDS, INTENT_LOCALES, getIntent } from '@/content/intents';
import { BLOG_POST_SLUGS, getLocalPosts, postLocales } from '@/content/posts';
import { baseLocale, locales, localizeUrl } from '@/paraglide/runtime.js';

/**
 * Date the tool pages (home + use-case pages) last changed in a way worth
 * recrawling. Bump it when their copy or features change.
 */
const TOOL_PAGES_UPDATED = '2026-12-11';

const LEGAL_SLUGS = ['privacy-policy', 'terms-of-service', 'licenses'] as const;

const legalPages = import.meta.glob<{ meta: { updated_at?: string } }>(
  '/src/content/pages/*.mdx',
  { eager: true },
);

function legalLocales(slug: string): string[] {
  const prefix = `/src/content/pages/${slug}.`;
  return Object.keys(legalPages)
    .filter((key) => key.startsWith(prefix))
    .map((key) => key.slice(prefix.length, -'.mdx'.length));
}

type Entry = {
  path: string;
  /** Locales that have their own copy of this page. */
  locales: readonly string[];
  lastModified?: string;
  changeFrequency: string;
  priority: number;
};

function urlFor(path: string, locale: string): string {
  return localizeUrl(`${envConfigs.app_url}${path || '/'}`, {
    locale: locale as (typeof locales)[number],
  }).href;
}

/** One <url> per localized version, each listing every alternate. */
function entryXml(e: Entry): string {
  const available = locales.filter((loc) => e.locales.includes(loc));
  const alternates =
    available.length > 1
      ? [
          ...available.map(
            (loc) =>
              `    <xhtml:link rel="alternate" hreflang="${loc}" href="${urlFor(e.path, loc)}"/>`,
          ),
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${urlFor(e.path, baseLocale)}"/>`,
        ]
      : [];
  return available
    .map((loc) =>
      [
        '  <url>',
        `    <loc>${urlFor(e.path, loc)}</loc>`,
        ...alternates,
        e.lastModified ? `    <lastmod>${e.lastModified.slice(0, 10)}</lastmod>` : null,
        `    <changefreq>${e.changeFrequency}</changefreq>`,
        `    <priority>${e.priority}</priority>`,
        '  </url>',
      ]
        .filter(Boolean)
        .join('\n'),
    )
    .join('\n');
}

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: async () => {
        const posts = getLocalPosts(baseLocale);
        const newestPost = posts.reduce<string | undefined>(
          (latest, post) => (!latest || post.updatedAt > latest ? post.updatedAt : latest),
          undefined,
        );
        const blogLocales = locales.filter((loc) =>
          BLOG_POST_SLUGS.some((slug) => postLocales(slug).includes(loc)),
        );

        const entries: Entry[] = [
          {
            path: '',
            locales,
            lastModified: TOOL_PAGES_UPDATED,
            changeFrequency: 'weekly',
            priority: 1,
          },
          ...INTENT_IDS.map((id) => ({
            path: getIntent(id, baseLocale).path,
            locales: INTENT_LOCALES,
            lastModified: TOOL_PAGES_UPDATED,
            changeFrequency: 'weekly',
            // The remove.bg page targets the highest-intent query we serve.
            priority: id === 'remove-bg-alternative' ? 0.9 : 0.8,
          })),
          {
            path: '/blog',
            locales: blogLocales,
            lastModified: newestPost,
            changeFrequency: 'weekly',
            priority: 0.6,
          },
          ...posts.map((post) => ({
            path: `/blog/${post.slug}`,
            locales: postLocales(post.slug),
            lastModified: post.updatedAt,
            changeFrequency: 'monthly',
            priority: 0.6,
          })),
          ...LEGAL_SLUGS.map((slug) => ({
            path: `/${slug}`,
            locales: legalLocales(slug),
            lastModified:
              legalPages[`/src/content/pages/${slug}.${baseLocale}.mdx`]?.meta.updated_at,
            changeFrequency: 'yearly',
            priority: 0.2,
          })),
        ];

        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
          ...entries.map(entryXml).filter(Boolean),
          '</urlset>',
          '',
        ].join('\n');

        return new Response(xml, {
          headers: { 'Content-Type': 'application/xml' },
        });
      },
    },
  },
});
