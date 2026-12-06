import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowDownToLine, ArrowRight, ArrowUpRight, AudioLines, Globe,
  Library, MonitorSmartphone, Play, SquareTerminal, UsersRound,
} from 'lucide-react';
import { SiteFooter, SiteHeader } from '@/components/site-chrome';
import { WhatsNew } from '@/components/whats-new';
import { latestRelease, PLAYER, recentReleases, RELEASES_PAGE } from '@/lib/release';

const services = [
  'YouTube Music', 'SoundCloud', 'Bandcamp', 'Spotify',
  'VK Music', 'Apple Music', 'Deezer', 'Tidal',
];

const features = [
  {
    icon: Library,
    title: 'One library, one queue',
    body: 'Search across your services and queue songs from different sources together. Use your own accounts to bring your likes and playlists with you.',
  },
  {
    icon: AudioLines,
    title: 'Make it sound like you',
    body: 'Follow synced lyrics, fine-tune your sound with an equalizer, and pick a theme and player layout that fit.',
  },
  {
    icon: UsersRound,
    title: 'Listen together',
    body: 'Share a room code and listen in sync. Everyone can add to the queue and the host decides who has the controls.',
    href: 'https://listen.noctorium.xyz',
    action: 'Open Listen Together',
  },
];

const platforms = [
  { icon: MonitorSmartphone, label: 'Desktop & mobile', detail: 'Windows, macOS, Linux, Android and iPhone', href: '/download' },
  { icon: SquareTerminal, label: 'Terminal', detail: 'CLI builds and one-line installers', href: '/download#terminal' },
  { icon: Globe, label: 'Web player', detail: 'Listen straight from your browser', href: PLAYER },
];

export default async function Home() {
  const [release, notes] = await Promise.all([latestRelease(), recentReleases(3)]);

  return (
    <div className="mx-auto flex min-h-dvh max-w-[1280px] flex-col px-5 sm:px-8 lg:px-12">
      <SiteHeader />
      <main>
        <section className="flex flex-col items-center py-12 text-center sm:py-16">
          <Image src="/noctorium.png" alt="" width={72} height={72} className="rounded-2xl" priority />
          <h1 className="site-display mt-6 text-balance text-[clamp(2.5rem,6.25vw,4.5rem)] font-bold leading-none">
            All your music.{' '}
            <span className="whitespace-nowrap text-accent">One player.</span>
          </h1>
          <p className="mt-4 max-w-lg text-pretty leading-relaxed text-muted-foreground sm:text-lg">
            Search across your music services, bring your likes and playlists, and play it all from one queue.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/download" className="site-button site-button-primary gap-2.5 px-5 py-3.5">
              <ArrowDownToLine aria-hidden className="size-[18px]" /> Download Noctorium
            </Link>
            <a href={PLAYER} className="site-button site-button-secondary gap-2.5 px-5 py-3.5">
              <Play aria-hidden className="size-[17px]" /> Open web player
            </a>
          </div>
          {release?.version && (
            <a href={RELEASES_PAGE} className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-accent">
              Release {release.version} <ArrowUpRight aria-hidden className="size-3.5" />
            </a>
          )}
        </section>

        <section aria-label="Supported services" className="border-y border-border py-5 sm:flex sm:items-baseline sm:gap-x-8">
          <h2 className="mb-3 shrink-0 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground sm:mb-0">Supported services</h2>
          <ul className="flex flex-wrap gap-x-5 gap-y-2.5 text-sm font-medium text-foreground/90">
            {services.map((service) => <li key={service}>{service}</li>)}
          </ul>
        </section>

        <section id="features" className="scroll-mt-8 py-14 sm:py-20">
          <h2 className="site-display mb-7 text-3xl font-bold sm:text-5xl">Music on your terms</h2>
          <div className="grid gap-3 md:grid-cols-3">
            {features.map(({ icon: Icon, title, body, href, action }) => (
              <article key={title} className="site-panel flex flex-col p-6 sm:p-7">
                <span className="site-icon"><Icon aria-hidden className="size-5" /></span>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">{body}</p>
                {href && (
                  <a href={href} className="mt-4 inline-flex items-center gap-1.5 self-start text-sm font-medium text-accent hover:underline">
                    {action} <ArrowUpRight aria-hidden className="size-4" />
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="install" className="scroll-mt-8 border-t border-border py-14 sm:py-20">
          <h2 className="site-display mb-7 text-3xl font-bold sm:text-5xl">Wherever you listen</h2>
          <div className="grid gap-3 md:grid-cols-3">
            {platforms.map(({ icon: Icon, label, detail, href }) => (
              <Link key={label} href={href} className="site-panel group flex items-center gap-3 p-4 transition-colors hover:border-primary/60 sm:p-5">
                <span className="site-icon"><Icon aria-hidden className="size-5" /></span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{label}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{detail}</span>
                </span>
                <ArrowRight aria-hidden className="size-4 shrink-0 text-accent transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
          <p id="car-and-tv" className="mt-5 text-sm text-muted-foreground">
            Also available for{' '}
            <Link href="/download#android" className="text-accent hover:underline">Android Auto, Android TV and supported cars</Link>.
          </p>
        </section>

        {notes.length ? <WhatsNew releases={notes} /> : (
          <section id="whats-new" className="border-t border-border py-12">
            <h2 className="site-display text-3xl font-bold">What&apos;s new</h2>
            <a href={RELEASES_PAGE} className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline">
              Read the release notes on GitHub <ArrowUpRight aria-hidden className="size-4" />
            </a>
          </section>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
