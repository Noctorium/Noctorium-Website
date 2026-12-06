import { Heart, ListMusic, Pause, Repeat, Shuffle, SkipBack, SkipForward } from 'lucide-react';

/* Made-up songs: the picture shows one queue drawing from several services, which is the whole idea. */
const queue = [
  { title: 'Night Bus Home', artist: 'Paper Lanterns', service: 'SoundCloud', time: '3:41', hue: 18 },
  { title: 'Glasshouse', artist: 'Mira Vale', service: 'Bandcamp', time: '4:12', hue: 190 },
  { title: 'Static Hearts', artist: 'The Low Orbit', service: 'Spotify', time: '2:58', hue: 140 },
  { title: 'Slow Satellites', artist: 'Ivo & the Tides', service: 'Deezer', time: '3:27', hue: 320 },
  { title: 'Fieldnotes', artist: 'Hollow Pines', service: 'Apple Music', time: '5:03', hue: 45 },
  { title: 'Undertow', artist: 'Nadia Kerr', service: 'Tidal', time: '3:16', hue: 220 },
  { title: 'Paper Moons', artist: 'Lisa & Ko', service: 'VK Music', time: '2:49', hue: 280 },
];

function Cover({ hue, className }: { hue: number; className: string }) {
  return (
    <span
      aria-hidden
      className={`block shrink-0 ${className}`}
      style={{ background: `linear-gradient(135deg, hsl(${hue} 80% 62%), hsl(${hue + 50} 70% 28%))` }}
    />
  );
}

/** A drawing of the player, not a screenshot: now playing beside a queue mixed from different services. */
export function PlayerPreview() {
  return (
    <figure className="relative mx-auto w-full max-w-4xl">
      <div aria-hidden className="pointer-events-none absolute -inset-x-10 -top-10 bottom-0 -z-10 bg-[radial-gradient(50%_60%_at_50%_30%,hsl(var(--primary)/0.28),transparent)]" />
      <div
        role="img"
        aria-label="The Noctorium player: a song from YouTube Music playing, with songs from SoundCloud, Bandcamp, Spotify, Deezer, Apple Music, Tidal and VK Music queued after it."
        className="grid overflow-hidden rounded-2xl border border-border bg-card/80 text-left shadow-2xl shadow-black/60 backdrop-blur md:grid-cols-[1.05fr_1fr]"
      >
        <div className="flex flex-col gap-5 border-b border-border p-5 sm:p-7 md:border-b-0 md:border-r">
          <Cover hue={262} className="aspect-square w-full max-w-[200px] self-center sm:max-w-[260px] rounded-xl shadow-lg shadow-black/50 md:max-w-none" />
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-lg font-semibold">Midnight Signals</p>
              <p className="truncate text-sm text-muted-foreground">Aurora Field · YouTube Music</p>
            </div>
            <Heart className="mt-1 size-5 shrink-0 fill-accent text-accent" />
          </div>
          <div>
            <div className="h-1.5 rounded-full bg-muted">
              <div className="h-full w-[38%] rounded-full bg-accent" />
            </div>
            <div className="mt-1.5 flex justify-between text-xs tabular-nums text-muted-foreground">
              <span>1:24</span><span>3:52</span>
            </div>
          </div>
          <div className="flex items-center justify-between px-2 text-muted-foreground">
            <Shuffle className="size-4" />
            <SkipBack className="size-5 fill-current text-foreground" />
            <span className="grid size-12 place-items-center rounded-full bg-foreground text-background">
              <Pause className="size-5 fill-current" />
            </span>
            <SkipForward className="size-5 fill-current text-foreground" />
            <Repeat className="size-4" />
          </div>
        </div>
        <div className="p-5 sm:p-7">
          <p className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <ListMusic className="size-4" /> Up next
          </p>
          <ul className="divide-y divide-border/70">
            {queue.map((song) => (
              <li key={song.title} className="flex items-center gap-3 py-3">
                <Cover hue={song.hue} className="size-10 rounded-md" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{song.title}</span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {song.artist}<span className="min-[400px]:hidden"> · {song.service}</span>
                  </span>
                </span>
                <span className="hidden rounded-full border border-border px-2 py-0.5 text-[11px] text-muted-foreground min-[400px]:inline">{song.service}</span>
                <span className="w-9 text-right text-xs tabular-nums text-muted-foreground">{song.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </figure>
  );
}
