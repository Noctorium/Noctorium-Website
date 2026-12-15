'use client';

import { useEffect, useId, useState, type KeyboardEvent } from 'react';
import { Apple, AppWindow, ChevronDown, Download as DownloadIcon, Globe, Smartphone, SquareTerminal, Terminal } from 'lucide-react';
import { cn } from '@/lib/utils';
import { RELEASES_PAGE, type Download } from '@/lib/release';

export type PlatformId = 'windows' | 'macos' | 'linux' | 'android' | 'iphone' | 'browser' | 'terminal';

/** One system's downloads, worked out on the server from the latest release and handed over as plain data. */
export type Platform = {
  id: PlatformId;
  label: string;
  /** What the big button says, and what it downloads (or opens). */
  action: string;
  href: string;
  size?: string;
  /** Two sentences at most: what this gets you, and anything to know first. */
  note: string;
  files: { label: string; file: Download }[];
  /** Shown as small links right under the button: the Noctorium Installer CLI, the installer for a terminal. */
  also?: { label: string; file: Download }[];
};

const ICONS: Record<PlatformId, React.ComponentType<{ className?: string }>> = {
  windows: AppWindow,
  macos: Apple,
  linux: Terminal,
  android: Smartphone,
  iphone: Apple,
  browser: Globe,
  terminal: SquareTerminal,
};

/** Which system this browser is on, from what it says about itself. Null when it does not say anything useful. */
function detect(available: PlatformId[]): PlatformId | null {
  if (typeof navigator === 'undefined') return null;
  const agent = navigator.userAgent;
  // An iPad asks for the desktop site and calls itself a Mac; its touch screen gives it away.
  const touchMac = /Macintosh/.test(agent) && navigator.maxTouchPoints > 1;
  const found: PlatformId | null = /iPhone|iPad|iPod/.test(agent) || touchMac ? 'iphone'
    : /Android/.test(agent) ? 'android'
      : /Windows/.test(agent) ? 'windows'
        : /Macintosh|Mac OS X/.test(agent) ? 'macos'
          : /Linux|X11|CrOS/.test(agent) ? 'linux'
            : null;
  if (found && available.includes(found)) return found;
  // No iPhone build in this release: the browser is what an iPhone can use.
  return found === 'iphone' ? 'browser' : null;
}

/**
 * The download page's one decision: which system. The browser's own is chosen to begin with and offered as one big
 * button; the tabs show any other, one at a time, with its other files folded away underneath.
 */
export function DownloadPicker({ platforms, extras, classic = false }: {
  platforms: Platform[];
  extras: Partial<Record<PlatformId, React.ReactNode>>;
  classic?: boolean;
}) {
  const pickerId = useId();
  const [selected, setSelected] = useState<PlatformId>(platforms[0].id);
  const [detected, setDetected] = useState<PlatformId | null>(null);

  useEffect(() => {
    const ids = platforms.map((p) => p.id);
    const fromLink = window.location.hash.slice(1) as PlatformId;
    const mine = detect(ids);
    setDetected(mine);
    if (ids.includes(fromLink)) setSelected(fromLink);
    else if (mine) setSelected(mine);
    // A link to another system on this same page (…/download#linux) changes only the hash.
    const follow = () => {
      const id = window.location.hash.slice(1) as PlatformId;
      if (ids.includes(id)) setSelected(id);
    };
    window.addEventListener('hashchange', follow);
    return () => window.removeEventListener('hashchange', follow);
  }, [platforms]);

  // On a phone the tabs scroll sideways: keep the chosen one in sight.
  useEffect(() => {
    if (classic) document.getElementById(`${pickerId}-${selected}`)?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [classic, pickerId, selected]);

  const choose = (id: PlatformId) => {
    setSelected(id);
    history.replaceState(null, '', `#${id}`);
  };

  const platform = platforms.find((p) => p.id === selected) ?? platforms[0];
  const Icon = ICONS[platform.id];
  const panelId = `${pickerId}-panel`;

  function navigateTabs(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let target: number;
    switch (event.key) {
      case 'ArrowLeft': target = (index + platforms.length - 1) % platforms.length; break;
      case 'ArrowRight': target = (index + 1) % platforms.length; break;
      case 'Home': target = 0; break;
      case 'End': target = platforms.length - 1; break;
      default: return;
    }

    event.preventDefault();
    const id = platforms[target].id;
    choose(id);
    document.getElementById(`${pickerId}-${id}`)?.focus();
  }

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div role="tablist" aria-label="Your system" className={classic
        ? '-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0'
        : 'grid grid-cols-2 gap-2 min-[380px]:grid-cols-3 sm:flex sm:flex-wrap lg:gap-1.5'}>
        {platforms.map((p, index) => {
          const TabIcon = ICONS[p.id];
          return (
            <button
              key={p.id}
              id={`${pickerId}-${p.id}`}
              role="tab"
              type="button"
              aria-selected={p.id === platform.id}
              aria-controls={panelId}
              tabIndex={p.id === platform.id ? 0 : -1}
              onClick={() => choose(p.id)}
              onKeyDown={(event) => navigateTabs(event, index)}
              className={cn(
                'inline-flex shrink-0 items-center justify-center gap-2 border text-sm font-medium transition-all duration-150',
                classic ? 'rounded-full px-4 py-2' : 'min-h-11 rounded-xl px-3 py-2',
                p.id === platform.id
                  ? 'border-primary/70 bg-primary/20 text-foreground shadow-sm shadow-primary/20'
                  : 'border-border/75 bg-card/45 text-muted-foreground hover:border-primary/40 hover:bg-card/75 hover:text-foreground',
              )}
            >
              <TabIcon aria-hidden className="size-4 shrink-0" />
              {p.label}
              {p.id === detected && <span className={cn('rounded-full bg-primary/25 px-1.5 text-[10px] font-semibold uppercase tracking-wide text-accent', !classic && 'hidden sm:inline')}>You</span>}
            </button>
          );
        })}
      </div>

      <div id={panelId} role="tabpanel" aria-labelledby={`${pickerId}-${platform.id}`} className={cn(
        'mt-5 rounded-2xl border p-5 sm:p-8',
        classic
          ? 'mt-6 border-border/70 bg-card/50 p-6 backdrop-blur'
          : 'border-primary/35 bg-[#0b0810] bg-[radial-gradient(ellipse_at_top_right,#211238,transparent_72%)]',
      )}>
        <div className={classic ? 'flex flex-col items-center text-center' : 'grid items-center gap-x-6 gap-y-4 md:grid-cols-[minmax(0,1fr)_auto]'}>
          <div className={classic ? 'contents' : 'flex items-center gap-3'}>
            <div className={cn('inline-flex shrink-0 items-center justify-center bg-primary/15 text-accent', classic ? 'size-14 rounded-2xl' : 'size-11 rounded-xl border border-primary/25')}>
              <Icon aria-hidden className={classic ? 'size-7' : 'size-5'} />
            </div>
            {!classic && <h2 className="site-display text-2xl font-bold sm:text-3xl">{platform.label === 'Mac' ? 'macOS' : platform.label}</h2>}
          </div>
          <p className={classic
            ? 'order-2 mt-4 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground'
            : 'max-w-lg text-pretty text-sm leading-relaxed text-muted-foreground md:col-start-1 md:row-start-2'}>{platform.note}</p>
          <a
            href={platform.href}
            className={classic
              ? 'order-1 mt-5 inline-flex items-center justify-center gap-3 rounded-xl bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30'
              : 'site-button site-button-primary max-w-full gap-2 px-4 py-3.5 text-center text-base sm:w-fit md:col-start-2 md:row-span-2 md:row-start-1'}
          >
            {platform.id === 'browser' ? <Globe className="size-5" /> : <DownloadIcon className="size-5" />}
            {!classic && platform.href === RELEASES_PAGE ? 'View downloads on GitHub' : platform.action}
            {platform.size && <span className="shrink-0 text-sm font-normal opacity-75">{platform.size}</span>}
          </a>
          {platform.also && platform.also.length > 0 && (
            <div className={classic ? 'order-3 mt-4 flex flex-wrap justify-center gap-2' : 'flex flex-wrap gap-2 md:col-span-2'}>
              {platform.also.map(({ label, file }) => (
                <a key={label} href={file.url} className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/40 px-3.5 py-1.5 text-sm text-muted-foreground transition hover:border-primary/50 hover:text-foreground">
                  <SquareTerminal className="size-4 text-accent" />
                  {label}
                  <span className="text-xs opacity-60">{file.size}</span>
                </a>
              ))}
            </div>
          )}
        </div>

        {extras[platform.id] && <div className="mt-6">{extras[platform.id]}</div>}

        {platform.files.length > 0 && (
          <details key={platform.id} className="group mt-6 rounded-xl border border-border/60 bg-background/40">
            <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-medium text-muted-foreground transition hover:text-foreground [&::-webkit-details-marker]:hidden">
              Other files for {platform.label}
              <ChevronDown className="size-4 transition group-open:rotate-180" />
            </summary>
            <div className="divide-y divide-border/50 border-t border-border/50">
              {platform.files.map(({ label, file }) => (
                <a key={label} href={file.url} className="flex items-baseline justify-between gap-3 px-4 py-2.5 text-sm text-muted-foreground transition hover:bg-primary/5 hover:text-foreground">
                  <span>{label}</span>
                  <span className="shrink-0 text-xs opacity-60">{file.size}</span>
                </a>
              ))}
            </div>
          </details>
        )}
      </div>
    </div>
  );
}
