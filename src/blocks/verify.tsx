import { Code, Network, WifiOff } from 'lucide-react';

import { envConfigs } from '@/config';
import { m } from '@/paraglide/messages.js';

/**
 * "Don't take our word for it": three checks anyone can run to confirm the
 * image never leaves the device. The tool shows a live offline badge while
 * it keeps working, which is the proof for step 2.
 */
export function Verify() {
  const steps = [
    {
      icon: Network,
      title: m['landing.verify.network.title'](),
      description: m['landing.verify.network.description'](),
    },
    {
      icon: WifiOff,
      title: m['landing.verify.offline.title'](),
      description: m['landing.verify.offline.description'](),
    },
    {
      icon: Code,
      title: m['landing.verify.source.title'](),
      description: m['landing.verify.source.description'](),
      href: envConfigs.github_url || undefined,
    },
  ];

  return (
    <section id="verify" className="px-4 pb-24 scroll-mt-20">
      <div className="mx-auto max-w-5xl rounded-3xl border border-border bg-card px-6 py-12 sm:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl tracking-tight sm:text-4xl">
            {m['landing.verify.title']()}
          </h2>
          <p className="mt-4 text-muted-foreground">{m['landing.verify.description']()}</p>
        </div>
        <ol className="mt-10 grid gap-6 sm:grid-cols-3">
          {steps.map(({ icon: Icon, title, description, href }, index) => (
            <li key={title} className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="flex size-8 items-center justify-center rounded-full bg-foreground text-sm font-medium text-background">
                  {index + 1}
                </span>
                <Icon className="size-5 text-muted-foreground" strokeWidth={1.75} />
              </div>
              <h3 className="font-medium">
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:no-underline"
                  >
                    {title}
                  </a>
                ) : (
                  title
                )}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
