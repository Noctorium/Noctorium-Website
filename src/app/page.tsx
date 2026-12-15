import Link from 'next/link';
import {
  ArrowDown, ArrowDownToLine, ArrowRight, ArrowUpRight, AudioLines, ChartNoAxesColumn, ChevronDown,
  Globe, Laptop, MicVocal, MonitorSmartphone, Palette, Play, Search, Sparkles, SquareTerminal, UsersRound, WifiOff,
} from 'lucide-react';
import { FeaturePreview } from '@/components/feature-previews';
import { FeatureTourNav } from '@/components/feature-tour-nav';
import { SiteFooter, SiteHeader } from '@/components/site-chrome';
import { NoteBlocks, splitNotes } from '@/lib/notes';
import { NOTES_PAGE, PLAYER, recentReleases, RELEASES_PAGE, TELEGRAM } from '@/lib/release';

const services = [
  'YouTube Music', 'SoundCloud', 'Bandcamp', 'Spotify',
  'VK Music', 'Apple Music', 'Deezer', 'Tidal',
];

const highlights = [
  { value: '8 services', label: 'One unified queue' },
  { value: 'Every screen', label: 'Desktop, phone, TV, car & CLI' },
  { value: 'Your accounts', label: 'Likes & playlists stay yours' },
  { value: 'Open source', label: 'Free, no ads or lock-in' },
];

const features = [
  {
    id: 'search',
    topic: 'Search & library',
    icon: Search,
    title: 'Search once. Queue from anywhere.',
    body: 'Look up songs, artists and playlists across your music services in one search. Your likes and playlists share a library, and tracks from different services can play in the same queue.',
  },
  {
    id: 'lyrics',
    topic: 'Synced lyrics',
    icon: MicVocal,
    title: 'Follow every line.',
    body: 'Read lyrics in time with the music, with word-by-word highlighting when lyrics support it. Switch between available sources from the player.',
  },
  {
    id: 'customize',
    topic: 'Customization',
    icon: Palette,
    title: 'Make the player yours.',
    body: 'Choose a theme, change the font or try a different Now Playing layout. Adjust the equalizer to shape the sound and build your own theme to match.',
  },
  {
    id: 'listen-together',
    topic: 'Listen Together',
    icon: UsersRound,
    title: 'Same track. Same moment.',
    body: 'Start a room, share the code and listen in sync with friends. Everyone can add songs to the queue, and the host decides who controls playback.',
    href: 'https://listen.noctorium.xyz',
    action: 'Open Listen Together',
  },
  {
    id: 'offline',
    topic: 'Offline listening',
    icon: WifiOff,
    title: 'Keep music for offline listening.',
    body: 'Save a song or playlist before you go. The desktop app saves MP3s with their cover art, and the phone app can wait for Wi-Fi before downloading.',
  },
  {
    id: 'listening-stats',
    topic: 'Listening stats',
    icon: ChartNoAxesColumn,
    title: 'See what you come back to.',
    body: 'With an optional Noctorium account, track your top songs and artists, listening streaks and recent plays across your devices.',
    href: 'https://stats.noctorium.xyz',
    action: 'Open listening stats',
  },
  {
    id: 'song-find',
    topic: 'Song Find',
    icon: AudioLines,
    title: 'Find the song you’re hearing.',
    body: 'Noctorium Song Find identifies music from your microphone or what’s playing on your device, then links to the track on supported services.',
    href: '/download#song-find',
    action: 'Get Song Find',
  },
  {
    id: 'devices',
    topic: 'Devices',
    icon: Laptop,
    title: 'From your phone to your TV.',
    body: 'Use Noctorium on Windows, macOS, Linux, Android and iPhone. There are options for Android TV, compatible cars, terminals and the web.',
    href: '/download',
    action: 'Find your download',
  },
];

const downloads = [
  {
    icon: MonitorSmartphone,
    label: 'Desktop & mobile apps',
    detail: 'Windows, macOS, Linux, Android and iPhone',
    href: '/download',
    external: false,
  },
  {
    icon: SquareTerminal,
    label: 'Terminal player',
    detail: 'CLI builds and one-line installers',
    href: '/download#terminal',
    external: false,
  },
  {
    icon: Globe,
    label: 'Web player',
    detail: 'Start listening right away in your browser',
    href: PLAYER,
    external: true,
  },
];

export default async function Home() {
  const releases = await recentReleases(3);
  const [latest, ...earlier] = releases;
  const latestNotes = latest ? splitNotes(latest.body) : null;

  return (
    <div className="mx-auto flex min-h-dvh max-w-[1280px] flex-col px-5 sm:px-8 lg:px-12">
      <SiteHeader />
      <main>
        <section className="relative mx-auto flex max-w-4xl flex-col items-center overflow-x-clip pb-14 pt-14 text-center sm:pb-20 sm:pt-20">
          <div aria-hidden className="ambient-grid pointer-events-none absolute inset-x-[-12rem] -top-10 -z-20 h-[34rem]" />
          <div aria-hidden className="hero-glow pointer-events-none absolute inset-x-0 top-2 -z-10 mx-auto h-80 max-w-2xl rounded-full bg-[radial-gradient(closest-side,hsl(var(--primary)/0.48),transparent)] blur-3xl" />

          {latest ? (
            <a
              href="#whats-new"
              className="intro inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/10 px-3.5 py-1.5 text-xs font-medium text-accent backdrop-blur-sm transition-colors hover:border-primary/60 hover:bg-primary/20 sm:text-sm"
            >
              <Sparkles aria-hidden className="size-3.5" />
              <span>v{latest.version} · Free &amp; open-source music player</span>
            </a>
          ) : (
            <p className="intro inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/60 px-3.5 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-sm sm:text-sm">
              Free and open-source music player
            </p>
          )}

          <h1 className="site-display mt-6 text-[clamp(2.85rem,8.8vw,7.4rem)] font-bold leading-[0.94]">
            <span className="intro block [--d:100ms]">All your music.</span>{' '}
            <span className="intro block text-accent [--d:220ms]"><span className="shimmer">One player.</span></span>
          </h1>

          <p className="intro mt-6 max-w-lg text-pretty leading-relaxed text-muted-foreground [--d:360ms] sm:text-lg">
            Search across your music services and play from one queue. Bring your likes and playlists with you.
          </p>

          <div className="intro mt-8 flex flex-wrap items-center justify-center gap-3.5 [--d:480ms]">
            <Link href="/download" className="site-button site-button-primary gap-2.5 px-6 py-3.5 text-sm sm:text-base">
              <ArrowDownToLine aria-hidden className="size-[18px]" /> Download Noctorium
            </Link>
            <a href={PLAYER} className="site-button site-button-secondary gap-2.5 px-5 py-3.5 text-sm sm:text-base">
              <Play aria-hidden className="size-4 text-accent" /> Open web player
            </a>
          </div>

          <dl className="intro mt-12 grid w-full max-w-3xl grid-cols-2 gap-3 text-left [--d:580ms] sm:grid-cols-4">
            {highlights.map((item) => (
              <div
                key={item.value}
                className="rounded-xl border border-border/70 bg-card/45 px-4 py-3 backdrop-blur-sm"
              >
                <dt className="text-sm font-semibold text-foreground">{item.value}</dt>
                <dd className="mt-0.5 text-xs text-muted-foreground">{item.label}</dd>
              </div>
            ))}
          </dl>

          <a href="#features" className="intro mt-8 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium text-muted-foreground transition-colors [--d:660ms] hover:text-accent">
            Explore features <ArrowDown aria-hidden className="size-4" />
          </a>
        </section>

        <div className="mx-auto max-w-4xl divide-y divide-border/80 border-t border-border/80">
          <section className="reveal py-8 text-center" aria-labelledby="music-services">
            <h2 id="music-services" className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Supported services
            </h2>
            <div className="marquee overflow-hidden py-1">
              {/* The list twice, so the slide loops without a seam; the copy is hidden from screen readers. */}
              <div className="marquee-track flex w-max">
                {[false, true].map((copy) => (
                  <ul key={String(copy)} aria-hidden={copy || undefined} className="flex shrink-0 gap-3 pr-3">
                    {services.map((service) => (
                      <li
                        key={service}
                        className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-border/75 bg-card/55 px-4 py-1.5 text-sm font-medium text-foreground/90 transition-colors hover:border-primary/50 hover:text-accent"
                      >
                        <span aria-hidden className="size-1.5 rounded-full bg-accent/80" />
                        {service}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </section>

          <section id="features" aria-labelledby="features-title" className="scroll-mt-24 md:grid md:grid-cols-[14rem_minmax(0,1fr)] md:gap-12">
            <div className="contents md:sticky md:top-28 md:block md:self-start md:py-12">
              <div className="pb-4 pt-10 md:p-0">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Feature tour</p>
                <h2 id="features-title" className="site-display mt-2 text-3xl font-semibold sm:text-4xl">What you can do</h2>
              </div>
              <FeatureTourNav chapters={features.map(({ id, topic }) => ({ id, topic }))} />
            </div>
            <ul className="divide-y divide-border/80">
              {features.map(({ id, topic, icon: Icon, title, body, href, action }, index) => (
                <li id={id} key={id} tabIndex={-1} className="scroll-mt-36 py-14 md:scroll-mt-24 md:py-20">
                  <div className="reveal w-full focus-within:!animate-none">
                    <div className="mb-5 flex items-center gap-3">
                      <span className="inline-flex size-10 items-center justify-center rounded-xl border border-primary/30 bg-primary/15 text-accent">
                        <Icon aria-hidden className="size-5" />
                      </span>
                      <span className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                        {String(index + 1).padStart(2, '0')} · {topic}
                      </span>
                    </div>
                    <h3 className="site-display text-balance text-3xl font-bold leading-[1.06] sm:text-5xl">{title}</h3>
                    <p className="mt-4 max-w-lg text-pretty leading-relaxed text-muted-foreground sm:text-lg">{body}</p>
                    <FeaturePreview id={id} />
                    {href && (
                      <Link href={href} className="mt-5 inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-medium text-accent transition-colors hover:text-foreground">
                        {action} <ArrowUpRight aria-hidden className="size-4" />
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section id="install" className="grid scroll-mt-24 gap-7 py-14 md:grid-cols-[1fr_1.65fr] md:gap-10 md:py-20">
            <div className="reveal">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Start listening</p>
              <h2 className="site-display mt-2 text-3xl font-semibold sm:text-4xl">Get Noctorium</h2>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                Pick the desktop installer, phone app, terminal player, or jump straight into the web player.
              </p>
            </div>
            <div className="space-y-3">
              {downloads.map(({ icon: Icon, label, detail, href, external }) => {
                const content = (
                  <>
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/15 text-accent transition-colors group-hover:bg-primary/25">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-foreground transition-colors group-hover:text-accent">{label}</span>
                      <span className="mt-0.5 block text-sm text-muted-foreground">{detail}</span>
                    </span>
                    {external ? (
                      <ArrowUpRight aria-hidden className="size-4 shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    ) : (
                      <ArrowRight aria-hidden className="size-4 shrink-0 text-accent transition-transform group-hover:translate-x-0.5" />
                    )}
                  </>
                );

                return external ? (
                  <a key={label} href={href} className="reveal surface-card group flex items-center gap-4 p-4">
                    {content}
                  </a>
                ) : (
                  <Link key={label} href={href} className="reveal surface-card group flex items-center gap-4 p-4">
                    {content}
                  </Link>
                );
              })}
              <p id="car-and-tv" className="pt-1 text-sm leading-relaxed text-muted-foreground">
                Also available for{' '}
                <Link href="/download#android" className="rounded-sm text-accent hover:underline">Android Auto, Android TV and supported cars</Link>.
              </p>
            </div>
          </section>

          <section id="whats-new" className="grid scroll-mt-24 gap-7 py-14 md:grid-cols-[1fr_1.65fr] md:gap-10 md:py-20">
            <div className="reveal">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Changelog</p>
              <h2 className="site-display mt-2 text-3xl font-semibold sm:text-4xl">What&apos;s new</h2>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                Pulled straight from the latest releases. Follow updates on{' '}
                <a href={TELEGRAM} className="text-accent underline decoration-dotted underline-offset-4 hover:text-foreground">
                  Telegram
                </a>
                .
              </p>
            </div>

            {latest && latestNotes ? (
              <div className="space-y-3">
                <details open className="reveal group rounded-2xl border border-primary/35 bg-card/55 backdrop-blur-sm">
                  <summary className="flex cursor-pointer list-none items-center gap-4 p-5 [&::-webkit-details-marker]:hidden">
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full bg-primary/20 px-2.5 py-0.5 text-xs font-semibold text-accent">
                          <Sparkles aria-hidden className="size-3" /> Latest
                        </span>
                        <span className="font-semibold text-foreground">Noctorium {latest.version}</span>
                      </span>
                      {latest.date && <span className="mt-1 block text-xs text-muted-foreground">{latest.date}</span>}
                    </span>
                    <ChevronDown aria-hidden className="size-4 shrink-0 text-accent transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="space-y-4 border-t border-border/60 px-5 pb-5 pt-4">
                    {latestNotes.summary && (
                      <p className="text-pretty text-sm leading-relaxed text-foreground/90">{latestNotes.summary}</p>
                    )}
                    <NoteBlocks blocks={latestNotes.blocks} />
                    <a href={latest.url} className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-accent hover:underline">
                      View release on GitHub <ArrowUpRight aria-hidden className="size-4" />
                    </a>
                  </div>
                </details>

                {earlier.map((item) => {
                  const itemNotes = splitNotes(item.body);
                  return (
                    <details key={item.version} className="reveal group rounded-xl border border-border/75 bg-card/35">
                      <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3.5 [&::-webkit-details-marker]:hidden">
                        <span className="font-semibold text-foreground">Noctorium {item.version}</span>
                        {item.date && <span className="text-xs text-muted-foreground">{item.date}</span>}
                        <ChevronDown aria-hidden className="ml-auto size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
                      </summary>
                      <div className="space-y-4 border-t border-border/60 px-4 pb-4 pt-3">
                        {itemNotes.summary && (
                          <p className="text-pretty text-sm leading-relaxed text-foreground/90">{itemNotes.summary}</p>
                        )}
                        <NoteBlocks blocks={itemNotes.blocks} />
                        <a href={item.url} className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-accent hover:underline">
                          View release on GitHub <ArrowUpRight aria-hidden className="size-4" />
                        </a>
                      </div>
                    </details>
                  );
                })}

                <div className="pt-1">
                  <a href={NOTES_PAGE} className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-accent">
                    All release notes on GitHub <ArrowUpRight aria-hidden className="size-4" />
                  </a>
                </div>
              </div>
            ) : (
              <a href={RELEASES_PAGE} className="inline-flex items-center gap-1.5 self-start rounded-sm text-sm font-medium text-accent hover:underline">
                View releases on GitHub <ArrowUpRight aria-hidden className="size-4" />
              </a>
            )}
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
