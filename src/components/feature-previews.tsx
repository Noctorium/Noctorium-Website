'use client';

import { useState, type CSSProperties } from 'react';
import {
  Car, Check, Disc3, Flame, Globe, HardDriveDownload, Headphones, Laptop,
  Mic, Radio, Smartphone, SquareTerminal, Tv, Users, Wifi,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const THEMES = [
  { name: 'Noctorium', accent: '#c499ff', primary: '#7c3aed', surface: 'from-violet-500/20 to-fuchsia-500/5', eq: [68, 84, 52, 76, 90] },
  { name: 'Midnight', accent: '#7dd3fc', primary: '#0284c7', surface: 'from-sky-500/20 to-indigo-500/5', eq: [55, 72, 88, 64, 70] },
  { name: 'Ember', accent: '#fda4af', primary: '#e11d48', surface: 'from-rose-500/20 to-orange-500/5', eq: [82, 62, 78, 92, 58] },
  { name: 'Forest', accent: '#6ee7b7', primary: '#059669', surface: 'from-emerald-500/20 to-teal-500/5', eq: [60, 80, 66, 74, 86] },
] as const;

export function FeaturePreview({ id }: { id: string }) {
  switch (id) {
    case 'search':
      return <SearchQueuePreview />;
    case 'lyrics':
      return <SyncedLyricsPreview />;
    case 'customize':
      return <ThemeCustomizerPreview />;
    case 'listen-together':
      return <ListenTogetherPreview />;
    case 'offline':
      return <OfflinePreview />;
    case 'listening-stats':
      return <StatsPreview />;
    case 'song-find':
      return <SongFindPreview />;
    case 'devices':
      return <DevicesPreview />;
    default:
      return null;
  }
}

function SearchQueuePreview() {
  const queue = [
    { title: 'Midnight City', artist: 'M83', service: 'YouTube Music', duration: '4:03', active: true },
    { title: 'Resonance (Live)', artist: 'HOME', service: 'SoundCloud', duration: '3:32', active: false },
    { title: 'Nightcall', artist: 'Kavinsky', service: 'Bandcamp', duration: '4:18', active: false },
  ];

  return (
    <div className="surface-card mt-6 max-w-lg overflow-hidden p-4">
      <div className="mb-3 flex items-center justify-between text-xs text-muted-foreground">
        <span className="font-medium text-foreground/90">Unified queue</span>
        <span>3 services · 1 list</span>
      </div>
      <div className="space-y-2">
        {queue.map((track) => (
          <div
            key={track.title}
            className={cn(
              'flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm',
              track.active
                ? 'border-primary/45 bg-primary/10'
                : 'border-border/50 bg-background/40',
            )}
          >
            <span
              className={cn(
                'inline-flex size-7 shrink-0 items-center justify-center rounded-lg text-xs font-semibold',
                track.active ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground',
              )}
            >
              <Disc3 aria-hidden className="size-3.5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-foreground">{track.title}</p>
              <p className="truncate text-xs text-muted-foreground">{track.artist}</p>
            </div>
            <span className="shrink-0 rounded-full border border-border/70 bg-background/70 px-2 py-0.5 text-[11px] font-medium text-accent">
              {track.service}
            </span>
            <span className="hidden shrink-0 text-xs tabular-nums text-muted-foreground sm:inline">
              {track.duration}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SyncedLyricsPreview() {
  return (
    <div className="surface-card mt-6 max-w-lg p-5">
      <div className="mb-3 flex items-center justify-between text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5 font-medium text-accent">
          <span className="size-1.5 rounded-full bg-accent" /> Word-by-word sync
        </span>
        <span className="tabular-nums">01:42 / 03:54</span>
      </div>
      <div className="space-y-2 font-medium tracking-tight">
        <p className="text-sm text-muted-foreground/50">Waiting in the neon glow of the avenue</p>
        <p className="text-lg font-semibold leading-snug text-foreground sm:text-xl">
          <span className="text-accent">Every single</span>{' '}
          <span className="text-foreground">line falls right on</span>{' '}
          <span className="text-muted-foreground/70">time</span>
        </p>
        <p className="text-sm text-muted-foreground/55">Turn the volume up and let the night carry through</p>
      </div>
    </div>
  );
}

function ThemeCustomizerPreview() {
  const [selected, setSelected] = useState(0);
  const theme = THEMES[selected];

  return (
    <div className="surface-card mt-6 max-w-lg p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-muted-foreground">Try a palette</span>
        <div className="flex items-center gap-1.5" role="group" aria-label="Preview themes">
          {THEMES.map((t, idx) => (
            <button
              key={t.name}
              type="button"
              onClick={() => setSelected(idx)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition',
                idx === selected
                  ? 'border-white/25 bg-white/10 text-foreground'
                  : 'border-border/60 bg-background/40 text-muted-foreground hover:text-foreground',
              )}
            >
              <span className="size-2.5 rounded-full" style={{ backgroundColor: t.accent }} />
              {t.name}
            </button>
          ))}
        </div>
      </div>

      <div
        className={cn(
          'mt-3.5 rounded-xl border border-white/10 bg-gradient-to-br p-3.5 transition-colors duration-300',
          theme.surface,
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium" style={{ color: theme.accent }}>
              Now Playing · {theme.name}
            </p>
            <p className="mt-0.5 text-sm font-semibold text-foreground">5-band equalizer active</p>
          </div>
          <div className="flex h-10 items-end gap-1.5" aria-hidden>
            {theme.eq.map((height, i) => (
              <span
                key={i}
                className="w-2 rounded-full transition-all duration-300"
                style={{
                  height: `${height}%`,
                  backgroundColor: i % 2 === 0 ? theme.accent : theme.primary,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ListenTogetherPreview() {
  return (
    <div className="surface-card mt-6 max-w-lg p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex size-9 items-center justify-center rounded-xl bg-primary/15 text-accent">
            <Radio aria-hidden className="size-4" />
          </span>
          <div>
            <p className="text-sm font-semibold text-foreground">Late Night Session</p>
            <p className="text-xs text-muted-foreground">Synced playback · Shared queue</p>
          </div>
        </div>
        <span className="rounded-lg border border-primary/35 bg-primary/10 px-2.5 py-1 font-mono text-xs font-semibold tracking-wider text-accent">
          NCTR-4829
        </span>
      </div>
      <div className="mt-3.5 flex items-center justify-between border-t border-border/60 pt-3 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5 text-foreground/90">
          <Users aria-hidden className="size-3.5 text-accent" /> 4 listeners in sync
        </span>
        <span>Host controls playback</span>
      </div>
    </div>
  );
}

function OfflinePreview() {
  return (
    <div className="surface-card mt-6 max-w-lg p-4">
      <div className="flex items-center gap-3">
        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-accent">
          <HardDriveDownload aria-hidden className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-foreground">Roadtrip Favorites · 42 tracks</p>
          <p className="text-xs text-muted-foreground">MP3 with embedded cover art & tags</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary/15 px-2.5 py-1 text-xs font-medium text-accent">
          <Check aria-hidden className="size-3" /> Saved
        </span>
      </div>
      <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 bg-background/40 px-2.5 py-1">
          <Wifi aria-hidden className="size-3.5 text-accent" /> Wi-Fi only on mobile
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 bg-background/40 px-2.5 py-1">
          <Headphones aria-hidden className="size-3.5 text-accent" /> Ready without signal
        </span>
      </div>
    </div>
  );
}

function StatsPreview() {
  const days = [
    { day: 'M', pct: 46 },
    { day: 'T', pct: 72 },
    { day: 'W', pct: 58 },
    { day: 'T', pct: 88 },
    { day: 'F', pct: 95 },
    { day: 'S', pct: 78 },
    { day: 'S', pct: 64 },
  ];

  return (
    <div className="surface-card mt-6 max-w-lg p-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground">This week across devices</p>
          <p className="text-base font-bold text-foreground">14h 28m listened</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/35 bg-primary/10 px-2.5 py-1 text-xs font-semibold text-accent">
          <Flame aria-hidden className="size-3.5" /> 19-day streak
        </span>
      </div>
      <div className="grid grid-cols-7 items-end gap-2 pt-2" aria-hidden>
        {days.map((d, i) => (
          <div key={i} className="flex flex-col items-center gap-1.5">
            <div className="flex h-14 w-full items-end rounded-md bg-background/50 p-1">
              <div
                className="w-full rounded-sm bg-gradient-to-t from-primary to-accent"
                style={{ height: `${d.pct}%` }}
              />
            </div>
            <span className="text-[11px] text-muted-foreground">{d.day}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SongFindPreview() {
  const bars = [
    { dur: '1.1s', delay: '0s', h: '70%' },
    { dur: '0.9s', delay: '0.15s', h: '100%' },
    { dur: '1.3s', delay: '0.05s', h: '65%' },
    { dur: '0.85s', delay: '0.25s', h: '92%' },
    { dur: '1.2s', delay: '0.1s', h: '78%' },
    { dur: '1.0s', delay: '0.2s', h: '88%' },
    { dur: '1.25s', delay: '0.3s', h: '60%' },
  ];

  return (
    <div className="surface-card mt-6 max-w-lg p-4">
      <div className="flex items-center gap-3.5">
        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-accent">
          <Mic aria-hidden className="size-5" />
        </span>
        <div className="flex h-8 items-end gap-1" aria-hidden>
          {bars.map((bar, i) => (
            <span
              key={i}
              className="eq-bar w-1 rounded-full bg-accent"
              style={{
                height: bar.h,
                '--eq-dur': bar.dur,
                '--eq-delay': bar.delay,
              } as CSSProperties}
            />
          ))}
        </div>
        <div className="min-w-0 flex-1 text-right">
          <p className="text-xs text-muted-foreground">Mic or system audio</p>
          <p className="truncate text-sm font-semibold text-foreground">Match found in seconds</p>
        </div>
      </div>
    </div>
  );
}

function DevicesPreview() {
  const items = [
    { icon: Laptop, label: 'Windows · macOS · Linux' },
    { icon: Smartphone, label: 'Android & iPhone' },
    { icon: Tv, label: 'Android TV' },
    { icon: Car, label: 'Android Auto & Cars' },
    { icon: SquareTerminal, label: 'Terminal CLI' },
    { icon: Globe, label: 'Web Player' },
  ];

  return (
    <div className="mt-6 flex max-w-lg flex-wrap gap-2">
      {items.map(({ icon: Icon, label }) => (
        <span
          key={label}
          className="inline-flex items-center gap-2 rounded-xl border border-border/80 bg-card/55 px-3 py-2 text-xs font-medium text-foreground/90"
        >
          <Icon aria-hidden className="size-3.5 text-accent" />
          {label}
        </span>
      ))}
    </div>
  );
}
