import type { ReactNode } from 'react';
import Link from 'next/link';
import { SiteFooter, SiteHeader } from '@/components/site-chrome';
import { DOCS } from '@/lib/docs';

/** A docs or policy page: the site's header, the list of pages beside the text, and the footer. */
export function DocLayout({ title, current, children }: { title: string; current?: string; children: ReactNode }) {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[1280px] flex-col px-5 sm:px-8 lg:px-12">
      <SiteHeader />
      <div className="grid gap-10 py-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:py-14">
        <nav aria-label="Docs" className="hidden flex-col gap-1 text-sm lg:sticky lg:top-24 lg:flex lg:self-start">
          <Link href="/docs" className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-foreground/80">Docs</Link>
          {DOCS.map((d) => (
            <Link
              key={d.slug}
              href={`/docs/${d.slug}`}
              aria-current={current === d.slug ? 'page' : undefined}
              className={current === d.slug
                ? 'rounded-lg bg-primary/15 px-2.5 py-1.5 font-medium text-accent'
                : 'rounded-lg px-2.5 py-1.5 text-muted-foreground hover:text-foreground'}
            >
              {d.title}
            </Link>
          ))}
          <Link
            href="/privacy"
            aria-current={current === 'privacy' ? 'page' : undefined}
            className={current === 'privacy'
              ? 'mt-2 rounded-lg bg-primary/15 px-2.5 py-1.5 font-medium text-accent'
              : 'mt-2 rounded-lg px-2.5 py-1.5 text-muted-foreground hover:text-foreground'}
          >
            Privacy policy
          </Link>
        </nav>
        <article className="doc-prose max-w-3xl">
          {current && (
            <Link href="/docs" className="mb-4 inline-block text-sm text-muted-foreground no-underline lg:hidden">
              ← All docs
            </Link>
          )}
          <h1 className="site-display text-4xl font-bold sm:text-5xl">{title}</h1>
          {children}
        </article>
      </div>
      <SiteFooter />
    </main>
  );
}
