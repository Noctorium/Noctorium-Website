import Link from 'next/link';
import {
  ArrowDown, ArrowDownToLine, ArrowRight, ArrowUpRight, AudioLines, ChartNoAxesColumn, ChevronDown,
  Laptop, MicVocal, MonitorSmartphone, Palette, Play, Search, SquareTerminal, UsersRound, WifiOff,
} from 'lucide-react';
import { SiteFooter, SiteHeader } from '@/components/site-chrome';
import { NoteBlocks, splitNotes } from '@/lib/notes';
import { PLAYER, recentReleases, RELEASES_PAGE } from '@/lib/release';

const services = [
  'YouTube Music', 'SoundCloud', 'Bandcamp', 'Spotify',
  'VK Music', 'Apple Music', 'Deezer', 'Tidal',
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
  { icon: MonitorSmartphone, label: 'Desktop & mobile apps', detail: 'Windows, macOS, Linux, Android and iPhone', href: '/download' },
  { icon: SquareTerminal, label: 'Terminal player', detail: 'CLI builds and one-line installers', href: '/download#terminal' },
];

export default async function Home() {
  const [release] = await recentReleases(1);
  const notes = release ? splitNotes(release.body) : null;

  return (
    <div className="mx-auto flex min-h-dvh max-w-[1280px] flex-col px-5 sm:px-8 lg:px-12">
      <SiteHeader />
      <main>
        <section className="relative mx-auto flex max-w-4xl flex-col items-center overflow-x-clip pb-12 pt-14 text-center sm:pb-16 sm:pt-20">
          <div aria-hidden className="hero-glow pointer-events-none absolute inset-x-0 top-4 -z-10 mx-auto h-72 max-w-2xl rounded-full bg-[radial-gradient(closest-side,hsl(var(--primary)/0.45),transparent)] blur-2xl" />
          <p className="intro text-sm font-medium text-muted-foreground">Free and open-source music player</p>
          <h1 className="site-display mt-5 text-[clamp(2.75rem,8.5vw,7.25rem)] font-bold leading-[0.94]">
            <span className="intro block [--d:120ms]">All your music.</span>{' '}
            <span className="intro block text-accent [--d:260ms]"><span className="shimmer">One player.</span></span>
          </h1>
          <p className="intro mt-6 max-w-md text-pretty leading-relaxed text-muted-foreground [--d:420ms] sm:text-lg">
            Search across your music services and play from one queue. Bring your likes and playlists with you.
          </p>
          <div className="intro mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 [--d:560ms]">
            <Link href="/download" className="site-button site-button-primary gap-2.5 px-5 py-3.5">
              <ArrowDownToLine aria-hidden className="size-[18px]" /> Download Noctorium
            </Link>
            <a href={PLAYER} className="inline-flex min-h-11 items-center gap-2 rounded-sm px-1 text-sm font-semibold text-foreground hover:text-accent">
              <Play aria-hidden className="size-4 text-accent" /> Open web player
            </a>
          </div>
          <a href="#features" className="intro mt-6 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium text-muted-foreground [--d:640ms] hover:text-accent">
            Explore features <ArrowDown aria-hidden className="size-4" />
          </a>
        </section>

        <div className="mx-auto max-w-4xl divide-y divide-border border-t border-border">
          <section id="features" aria-labelledby="features-title" className="grid scroll-mt-24 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-12">
            <div className="self-start pt-10 md:sticky md:top-28 md:py-10">
              <h2 id="features-title" className="site-display text-3xl font-semibold sm:text-4xl">What you can do</h2>
              <nav aria-label="Feature tour" className="mt-6 hidden md:block">
                <ul className="space-y-1">
                  {features.map(({ id, topic }) => (
                    <li key={id}>
                      <a href={`#${id}`} className="block rounded-md px-2.5 py-2 text-sm text-muted-foreground hover:bg-card hover:text-accent">{topic}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
            <ul className="divide-y divide-border">
              {features.map(({ id, icon: Icon, title, body, href, action }) => (
                <li id={id} key={id} className="flex min-h-[48svh] scroll-mt-24 items-center py-12 md:min-h-[60svh] md:py-16">
                  <div className="reveal w-full focus-within:!animate-none">
                    <Icon aria-hidden className="mb-5 size-7 text-accent sm:mb-6 sm:size-8" />
                    <h3 className="site-display text-balance text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">{title}</h3>
                    <p className="mt-4 max-w-lg text-pretty leading-relaxed text-muted-foreground sm:text-lg">{body}</p>
                    {href && (
                      <Link href={href} className="mt-5 inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-medium text-accent hover:underline">
                        {action} <ArrowUpRight aria-hidden className="size-4" />
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="reveal py-6 text-center" aria-labelledby="music-services">
            <h2 id="music-services" className="mb-4 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">Supported services</h2>
            <div className="marquee overflow-hidden">
              {/* The list twice, so the slide loops without a seam; the copy is hidden from screen readers. */}
              <div className="marquee-track flex w-max">
                {[false, true].map((copy) => (
                  <ul key={String(copy)} aria-hidden={copy || undefined} className="flex shrink-0 gap-x-10 pr-10 text-base font-medium sm:gap-x-14 sm:pr-14">
                    {services.map((service) => <li key={service} className="whitespace-nowrap transition-colors hover:text-accent">{service}</li>)}
                  </ul>
                ))}
              </div>
            </div>
          </section>

          <section id="install" className="grid scroll-mt-8 gap-7 py-12 md:grid-cols-[1fr_1.65fr] md:gap-10 md:py-16">
            <h2 className="reveal site-display text-3xl font-semibold sm:text-4xl">Get Noctorium</h2>
            <div>
              <ul className="divide-y divide-border">
                {downloads.map(({ icon: Icon, label, detail, href }) => (
                  <li key={label} className="reveal">
                    <Link href={href} className="group flex items-center gap-4 rounded-sm py-4 text-foreground hover:text-accent sm:gap-5">
                      <Icon aria-hidden className="size-5 shrink-0 text-accent" />
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold">{label}</span>
                        <span className="mt-1 block text-sm text-muted-foreground">{detail}</span>
                      </span>
                      <ArrowRight aria-hidden className="size-4 shrink-0 text-accent transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
              <p id="car-and-tv" className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Also available for{' '}
                <Link href="/download#android" className="rounded-sm text-accent hover:underline">Android Auto, Android TV and supported cars</Link>.
              </p>
            </div>
          </section>

          <section id="whats-new" className="grid scroll-mt-8 gap-7 py-12 md:grid-cols-[1fr_1.65fr] md:gap-10 md:py-16">
            <h2 className="reveal site-display text-3xl font-semibold sm:text-4xl">What&apos;s new</h2>
            {release && notes ? (
              <details className="reveal group border-y border-border">
                <summary className="flex cursor-pointer list-none items-center gap-4 rounded-sm py-4 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">Noctorium {release.version}</span>
                    {release.date && <span className="mt-1 block text-sm text-muted-foreground">{release.date}</span>}
                  </span>
                  <ChevronDown aria-hidden className="size-4 shrink-0 text-accent transition-transform group-open:rotate-180" />
                </summary>
                <div className="space-y-4 pb-5">
                  {notes.summary && <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{notes.summary}</p>}
                  <NoteBlocks blocks={notes.blocks} />
                  <a href={release.url} className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-accent hover:underline">
                    View release on GitHub <ArrowUpRight aria-hidden className="size-4" />
                  </a>
                </div>
              </details>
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
