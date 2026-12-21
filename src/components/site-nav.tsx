'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowDownToLine, Github, Menu, Play, X } from 'lucide-react';
import { cn } from '@/lib/utils';

type SiteNavProps = {
  discordUrl: string;
  githubUrl: string;
  playerUrl: string;
};

export function SiteNav({ discordUrl, githubUrl, playerUrl }: SiteNavProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const linkClass = (active: boolean) =>
    cn(
      'inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm transition-colors',
      active ? 'bg-primary/15 font-medium text-accent' : 'text-muted-foreground hover:text-foreground',
    );

  return (
    <>
      <nav aria-label="Main navigation" className="hidden items-center gap-1.5 sm:flex sm:gap-2">
        <Link href="/#features" className={linkClass(false)}>
          Features
        </Link>
        <Link href="/docs" className={linkClass(pathname.startsWith('/docs'))}>
          Docs
        </Link>
        <Link href="/supporters" className={linkClass(pathname === '/supporters')}>
          Supporters
        </Link>
        <a href={discordUrl} className={linkClass(false)}>
          Discord
        </a>
        <a
          href={githubUrl}
          aria-label="Noctorium on GitHub"
          className="inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
        >
          <Github aria-hidden className="size-4" />
        </a>
        <Link
          href="/download"
          className={cn(
            'site-button site-button-primary ml-1.5 gap-2 px-4 py-2 text-sm',
            pathname === '/download' && 'ring-2 ring-accent/50 ring-offset-2 ring-offset-background',
          )}
        >
          <ArrowDownToLine aria-hidden className="size-4" /> Download
        </Link>
      </nav>

      <div className="flex items-center gap-2 sm:hidden">
        <Link href="/download" className="site-button site-button-primary gap-1.5 px-3.5 py-2 text-sm">
          <ArrowDownToLine aria-hidden className="size-4" /> Download
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex size-10 items-center justify-center rounded-xl border border-border/80 bg-card/60 text-foreground transition-colors hover:border-primary/50 hover:text-accent"
        >
          {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
        </button>
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="w-full basis-full border-t border-border/70 pb-2 pt-3 sm:hidden"
        >
          <div className="grid gap-1">
            <Link
              href="/#features"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
            >
              Features
            </Link>
            <Link
              href="/download"
              onClick={() => setOpen(false)}
              className={cn(
                'rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                pathname === '/download'
                  ? 'bg-primary/15 text-accent'
                  : 'text-muted-foreground hover:bg-card hover:text-foreground',
              )}
            >
              Download
            </Link>
            <a
              href={playerUrl}
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-card hover:text-accent"
            >
              <Play aria-hidden className="size-3.5 text-accent" /> Web player
            </a>
            <Link
              href="/docs"
              onClick={() => setOpen(false)}
              className={cn(
                'rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                pathname.startsWith('/docs')
                  ? 'bg-primary/15 text-accent'
                  : 'text-muted-foreground hover:bg-card hover:text-foreground',
              )}
            >
              Docs
            </Link>
            <Link
              href="/supporters"
              onClick={() => setOpen(false)}
              className={cn(
                'rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                pathname === '/supporters'
                  ? 'bg-primary/15 text-accent'
                  : 'text-muted-foreground hover:bg-card hover:text-foreground',
              )}
            >
              Supporters
            </Link>
            <div className="mt-1 flex items-center gap-4 border-t border-border/60 px-3 pt-2.5 text-sm text-muted-foreground">
              <a href={discordUrl} onClick={() => setOpen(false)} className="hover:text-foreground">
                Discord
              </a>
              <a href={githubUrl} onClick={() => setOpen(false)} className="hover:text-foreground">
                GitHub
              </a>
            </div>
          </div>
        </nav>
      )}
    </>
  );
}
