import type { ReactNode } from 'react';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Footer } from '@/blocks/footer';
import { Header } from '@/blocks/header';
import { envConfigs } from '@/config';
import {
  getIntent,
  INTENT_LOCALES,
  intentChrome,
  intentLinks,
  type IntentComparison,
  type IntentId,
} from '@/content/intents';
import { Link } from '@/core/i18n/navigation';
import { Remover } from '@/features/remover/remover';
import { cn } from '@/lib/utils';
import { breadcrumbJsonLd, localeAlternateLinks, shareMeta } from '@/lib/seo';
import { baseLocale, getLocale, localizeUrl } from '@/paraglide/runtime.js';

type IntentLoader = { locale: string };

const INLINE_LINK = /\[([^\]]+)\]\((\/[^)]*|https:\/\/[^)]+)\)/g;

function plainText(text: string): string {
  return text.replace(INLINE_LINK, '$1');
}

function InlineText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(INLINE_LINK)) {
    const index = match.index ?? 0;
    parts.push(text.slice(last, index));
    parts.push(
      <Link
        key={index}
        href={match[2]}
        className="text-foreground underline underline-offset-4 hover:no-underline"
      >
        {match[1]}
      </Link>,
    );
    last = index + match[0].length;
  }
  parts.push(text.slice(last));
  return <>{parts}</>;
}

function intentHead(id: IntentId, locale: string) {
  const copy = getIntent(id, locale);
  const chrome = intentChrome(locale);
  // A locale without its own copy renders English; canonicalise to it.
  const loc = (INTENT_LOCALES.includes(locale) ? locale : baseLocale) as ReturnType<
    typeof getLocale
  >;
  const canonical = localizeUrl(`${envConfigs.app_url}${copy.path}`, { locale: loc }).href;
  const home = localizeUrl(`${envConfigs.app_url}/`, { locale: loc }).href;
  return {
    meta: shareMeta(`${copy.title} | ${envConfigs.app_name}`, copy.description, canonical),
    links: [
      { rel: 'canonical' as const, href: canonical },
      ...localeAlternateLinks(copy.path, INTENT_LOCALES),
    ],
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify([
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: copy.faqs.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: { '@type': 'Answer', text: plainText(item.answer) },
            })),
          },
          breadcrumbJsonLd([
            { name: chrome.homeLabel, url: home },
            { name: copy.navLabel, url: canonical },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'HowTo',
            name: copy.h1,
            description: plainText(copy.description),
            inLanguage: locale,
            tool: { '@type': 'HowToTool', name: envConfigs.app_name },
            step: chrome.howToSteps.map((text, index) => ({
              '@type': 'HowToStep',
              position: index + 1,
              text,
              url: `${canonical}#tool`,
            })),
          },
        ]),
      },
    ],
  };
}

export function intentRoute(id: IntentId) {
  return {
    loader: (): IntentLoader => ({ locale: getLocale() }),
    head: ({ loaderData }: { loaderData?: IntentLoader }) =>
      intentHead(id, loaderData?.locale ?? 'en'),
    component: function IntentRoute() {
      return <IntentPage id={id} />;
    },
  };
}

export function IntentLinks({ current }: { current?: IntentId }) {
  const locale = getLocale();
  const { relatedHeading } = intentChrome(locale);
  const links = intentLinks(locale).filter((link) => link.id !== current);
  return (
    <nav
      aria-label={relatedHeading}
      className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm"
    >
      {links.map((link) => (
        <Link
          key={link.id}
          href={link.href}
          className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

function ComparisonTable({ comparison }: { comparison: IntentComparison }) {
  const [corner, ...products] = comparison.columns;
  const ours = products.length - 1;
  return (
    <section className="mt-10">
      <h2 className="text-lg font-semibold tracking-tight">{comparison.heading}</h2>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
        <table className="w-full min-w-[560px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40">
              <th scope="col" className="px-4 py-3 font-medium text-muted-foreground">
                {corner}
              </th>
              {products.map((name, index) => (
                <th
                  key={name}
                  scope="col"
                  className={cn('px-4 py-3 font-semibold', index === ours && 'text-foreground')}
                >
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map((row) => (
              <tr key={row.label} className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 align-top font-medium">
                  {row.label}
                </th>
                {row.cells.map((cell, index) => (
                  <td
                    key={index}
                    className={cn(
                      'px-4 py-3 align-top leading-6',
                      index === ours ? 'bg-muted/30 font-medium text-foreground' : 'text-muted-foreground',
                    )}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {comparison.note ? (
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          <InlineText text={comparison.note} />
        </p>
      ) : null}
    </section>
  );
}

function IntentPage({ id }: { id: IntentId }) {
  const locale = getLocale();
  const copy = getIntent(id, locale);
  const chrome = intentChrome(locale);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <section className="px-4 pt-10 pb-8 sm:pt-14">
          <div className="mx-auto max-w-3xl text-center">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
              <ol className="inline-flex items-center gap-2">
                <li>
                  <Link href="/" className="underline-offset-4 hover:text-foreground hover:underline">
                    {chrome.homeLabel}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-foreground">
                  {copy.navLabel}
                </li>
              </ol>
            </nav>
            <h1 className="font-serif text-4xl leading-[1.1] tracking-tight sm:text-5xl">
              {copy.h1}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              <InlineText text={copy.lead} />
            </p>
          </div>
        </section>

        <section id="tool" className="scroll-mt-20 px-4 pb-12">
          <div className="mx-auto max-w-4xl">
            <Remover preset={copy.preset} swatches={copy.swatches} />
          </div>
        </section>

        <section className="px-4 pb-20">
          <div className="mx-auto max-w-3xl">
            {copy.caution ? (
              <p className="rounded-2xl border border-border bg-muted/40 px-5 py-4 text-sm leading-relaxed text-foreground">
                <InlineText text={copy.caution} />
              </p>
            ) : null}

            {copy.comparison ? <ComparisonTable comparison={copy.comparison} /> : null}

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <h2 className="text-lg font-semibold tracking-tight">{chrome.fitHeading}</h2>
                <p className="mt-2 leading-7 text-muted-foreground"><InlineText text={copy.fit} /></p>
              </div>
              <div>
                <h2 className="text-lg font-semibold tracking-tight">{chrome.notFitHeading}</h2>
                <p className="mt-2 leading-7 text-muted-foreground"><InlineText text={copy.notFit} /></p>
              </div>
            </div>

            <h2 className="mt-14 text-lg font-semibold tracking-tight">{chrome.faqHeading}</h2>
            <Accordion className="mt-2 w-full">
              {copy.faqs.map((item) => (
                <AccordionItem key={item.question} value={item.question}>
                  <AccordionTrigger className="cursor-pointer py-5 text-left text-base font-medium hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 leading-relaxed text-muted-foreground">
                    <InlineText text={item.answer} />
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="mt-12">
              <h2 className="mb-4 text-center text-sm font-medium text-muted-foreground">
                {chrome.relatedHeading}
              </h2>
              <IntentLinks current={id} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
