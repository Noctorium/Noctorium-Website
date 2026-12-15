import type { Metadata } from 'next';
import { AppWindow, Atom, AudioLines, ChartColumn, ChevronDown, Feather, LayoutGrid, Monitor, ShieldCheck, SquareTerminal, UserRound, Zap } from 'lucide-react';
import { CopyCommand } from '@/components/copy-command';
import { DownloadPicker, type Platform } from '@/components/download-picker';
import { ObtainiumButtons } from '@/components/obtainium';
import { SiteFooter, SiteHeader } from '@/components/site-chrome';
import { latestRelease, PLAYER, RELEASES_PAGE, type Download, type Release } from '@/lib/release';

export const metadata: Metadata = {
  title: 'Download Noctorium',
  description: 'Noctorium for Windows, macOS, Linux, Android and iPhone, in a terminal, or in the browser.',
};

const POWERSHELL_INSTALL = 'irm https://noctorium.xyz/install | iex';
const SHELL_INSTALL = 'curl -fsSL https://noctorium.xyz/install | sh';

type Files = [string, Download | undefined][];
const present = (files: Files) => files.filter((f): f is [string, Download] => Boolean(f[1])).map(([label, file]) => ({ label, file }));

/** Every system's downloads, from what the latest release actually has. A system with nothing to offer is left out. */
function platforms(r: Release | null): Platform[] {
  const fallback = RELEASES_PAGE;
  const list: Platform[] = [
    {
      id: 'windows', label: 'Windows', action: 'Download for Windows',
      href: r?.installers.windows?.url ?? fallback, size: r?.installers.windows?.size,
      note: 'A small installer that fetches the current Noctorium, checks it against its published checksum and installs it — and the CLI, Stats, Rust, Song Find, Electron, Tauri, GTK or WinUI too, if you tick them. After that, Noctorium updates itself.',
      files: present([['Noctorium setup .exe', r?.direct.windows], ['Noctorium .msi', r?.direct.windowsMsi]]),
      also: present([['Noctorium Installer CLI', r?.installers.windowsCli]]),
    },
    {
      id: 'macos', label: 'Mac', action: 'Download for Mac',
      href: r?.direct.macArm?.url ?? fallback, size: r?.direct.macArm?.size,
      note: 'For Apple silicon, every Mac since late 2020. Open the .dmg and drag Noctorium into Applications; it is not signed by Apple, so the first time choose Open Anyway in System Settings › Privacy & Security — or use the one line under Terminal, which skips that.',
      files: present([['Intel Mac .dmg', r?.direct.macIntel]]),
      also: present([['Noctorium Installer CLI', r?.installers.macCli]]),
    },
    {
      id: 'linux', label: 'Linux', action: 'Download for Linux',
      href: r?.installers.linux?.url ?? fallback, size: r?.installers.linux?.size,
      note: 'The installer picks the right package for Debian, Ubuntu, Fedora, openSUSE or Arch. mpv comes from your distribution, except in the Flatpak, which carries its own.',
      files: present([
        ['Debian, Ubuntu, Mint .deb', r?.direct.debian], ['Fedora, openSUSE .rpm', r?.direct.fedora], ['Arch .pkg.tar.zst', r?.direct.arch],
        ['AppImage', r?.direct.appImage], ['Flatpak', r?.direct.flatpak], ['Installer as an AppImage', r?.installers.linuxAppImage],
      ]),
      also: present([['Noctorium Installer CLI', r?.installers.linuxCli]]),
    },
    {
      id: 'android', label: 'Android', action: 'Download for Android',
      href: r?.direct.android?.url ?? fallback, size: r?.direct.android?.size,
      note: 'Noctorium for phones, with Android Auto, and it updates itself. Android TV and cars with Google built in have a Noctorium of their own, below. For an older or smaller phone, Noctorium Lite is the same music in a fraction of the space.',
      files: present([
        ['Noctorium for Android TV', r?.direct.androidTv], ['Noctorium for cars with Google built in', r?.direct.androidCar],
        ['Noctorium Lite — about 130 KB, Android 5 and up', r?.lite], ['Installer app', r?.installers.android],
      ]),
    },
    ...(r?.ios ? [{
      id: 'iphone' as const, label: 'iPhone', action: 'Download for iPhone and iPad',
      href: r.ios.url, size: r.ios.size,
      note: 'Not on the App Store: install the .ipa with AltStore or SideStore, which sign it with your own Apple ID. Or play in the browser, with nothing to install.',
      files: [],
    }] : []),
    {
      id: 'browser', label: 'Browser', action: 'Open the web player', href: PLAYER,
      note: 'YouTube Music and SoundCloud with nothing to install, your likes and playlists kept in the browser, and your Noctorium account if you want one. With your own accounts, noctorium web serves the same player from your computer to every browser in the house.',
      files: [],
    },
    {
      id: 'terminal', label: 'Terminal', action: 'Get the CLI', href: '#cli',
      note: 'The whole player in a terminal — covers, synced lyrics, every theme, by keyboard or mouse. Or install anything with one line: it asks which of Noctorium, the CLI, Stats, Rust and Song Find you want.',
      files: present([['CLI for Windows', r?.cli.windows], ['CLI for Linux', r?.cli.linux], ['CLI for Apple silicon', r?.cli.macArm], ['CLI for an Intel Mac', r?.cli.macIntel]]),
    },
  ];
  return list;
}

export default async function DownloadPage({ classic = false }: { classic?: boolean }) {
  const r = await latestRelease();

  const oneLine = (
    <div className="flex flex-col gap-2">
      <CopyCommand label="Windows" command={POWERSHELL_INSTALL} />
      <CopyCommand label="macOS, Linux" command={SHELL_INSTALL} />
      <details className="mt-1">
        <summary className="cursor-pointer list-none text-center text-xs text-muted-foreground transition hover:text-foreground">
          <span className="underline decoration-dotted underline-offset-4">If this site is ever down: the same, straight from GitHub</span>
        </summary>
        <div className="mt-2 flex flex-col gap-2">
          <CopyCommand label="Windows" command="irm https://raw.githubusercontent.com/Noctorium/Noctorium-Installer/main/scripts/install.ps1 | iex" />
          <CopyCommand label="macOS, Linux" command="curl -fsSL https://raw.githubusercontent.com/Noctorium/Noctorium-Installer/main/scripts/install.sh | sh" />
        </div>
      </details>
    </div>
  );

  const obtainium = (
    <details className="group rounded-xl border border-border/60 bg-background/40">
      <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-medium text-muted-foreground transition hover:text-foreground [&::-webkit-details-marker]:hidden">
        Keep it up to date with Obtainium
        <ChevronDown className="size-4 transition group-open:rotate-180" />
      </summary>
      <div className="border-t border-border/50 p-4">
        <ObtainiumButtons hasLite={Boolean(r?.lite)} />
      </div>
    </details>
  );

  return (
    <main className={classic
      ? 'mx-auto flex min-h-dvh w-full max-w-5xl flex-col px-4 sm:px-6'
      : 'mx-auto flex min-h-dvh w-full max-w-[1280px] flex-col px-5 sm:px-8 lg:px-12'}>
      <SiteHeader classic={classic} />

      <section className={classic ? 'pb-8 pt-6 text-center sm:pt-10' : 'relative mx-auto w-full max-w-3xl pb-6 pt-10 sm:pb-8 sm:pt-14'}>
        {!classic && (
          <div aria-hidden className="pointer-events-none absolute -top-6 left-1/2 -z-10 h-56 w-full max-w-xl -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,hsl(var(--primary)/0.3),transparent)] blur-3xl" />
        )}
        {!classic && r?.version && (
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/10 px-3 py-1 text-xs font-medium text-accent">
            Latest release · v{r.version}
          </p>
        )}
        <h1 className={classic
          ? 'text-balance text-4xl font-bold tracking-tight sm:text-5xl'
          : 'site-display text-balance text-4xl font-bold sm:text-6xl'}>Download Noctorium</h1>
        <p className={classic ? 'mx-auto mt-3 max-w-lg text-pretty text-muted-foreground' : 'mt-3 max-w-xl text-pretty text-muted-foreground sm:text-lg'}>
          {classic
            ? <>{r ? <>Version {r.version} — </> : null}free, open source, and it keeps itself up to date.</>
            : 'Choose your device for the installer, app, or terminal downloads.'}
        </p>
      </section>

      <section className="pb-16">
        <DownloadPicker platforms={platforms(r)} extras={{
          android: obtainium,
          terminal: oneLine,
          ...(!classic && {
            windows: <PlatformInstaller label="Windows" command={POWERSHELL_INSTALL} />,
            macos: <PlatformInstaller label="macOS" command={SHELL_INSTALL} />,
            linux: <PlatformInstaller label="Linux" command={SHELL_INSTALL} />,
          }),
        }} classic={classic} />
        <p className="mx-auto mt-4 flex max-w-lg items-start justify-center gap-2 text-center text-xs text-muted-foreground">
          <ShieldCheck className="mt-px size-4 shrink-0 text-accent/80" />
          {classic ? <span>
            Every file is checked against the release&apos;s <code className="text-accent">SHA256SUMS.txt</code> before it is installed.{' '}
            <a href={RELEASES_PAGE} className="underline decoration-dotted underline-offset-4 hover:text-foreground">All files on the releases page</a>
          </span> : <span>
            The installer verifies downloaded files against the release checksums.{' '}
            <a href={RELEASES_PAGE} className="underline underline-offset-4 hover:text-foreground">View releases and checksums</a>
          </span>}
        </p>
      </section>

      <section id="more" className={classic ? 'scroll-mt-8 pb-16' : 'mx-auto w-full max-w-3xl scroll-mt-8 border-t border-border pb-16 pt-8'}>
        <h2 className={classic ? 'mb-2 text-center text-2xl font-bold tracking-tight' : 'site-display mb-2 text-3xl font-bold'}>More from Noctorium</h2>
        <p className={classic ? 'mx-auto mb-6 max-w-lg text-center text-sm text-muted-foreground' : 'mb-6 text-sm text-muted-foreground'}>
          {classic ? 'Apps of their own, in the same release.' : 'Companion apps and other editions in the same release.'}
        </p>
        {/* items-start: a tile opened to its files grows alone, rather than stretching the one beside it. */}
        <div className="grid items-start gap-3 sm:grid-cols-2">
          <AppTile id="cli" tag="Terminal" icon={<SquareTerminal className="size-5" />} title="Noctorium CLI" body="The whole player in a terminal, and noctorium web for every browser in the house."
            files={[['Windows', r?.cli.windows], ['Linux', r?.cli.linux], ['macOS, Apple silicon', r?.cli.macArm], ['macOS, Intel', r?.cli.macIntel]]} />
          <AppTile id="electron" tag="Desktop" icon={<Atom className="size-5" />} title="Noctorium Electron" body="The whole player in its own window, on Noctorium's Kotlin engine."
            files={[['Windows', r?.electron.windows], ['Linux', r?.electron.linux], ['macOS, Apple silicon', r?.electron.macArm], ['macOS, Intel', r?.electron.macIntel]]} />
          <AppTile id="tauri" tag="Desktop" icon={<AppWindow className="size-5" />} title="Noctorium Tauri" body="The same, in a smaller native window."
            files={[['Windows', r?.tauri.windows], ['Linux (.deb)', r?.tauri.linux], ['macOS, Apple silicon', r?.tauri.macArm], ['macOS, Intel', r?.tauri.macIntel]]} />
          <AppTile id="gtk" tag="Linux" icon={<Monitor className="size-5" />} title="Noctorium GTK" body="The same, in a GTK 4 window for Linux, with mpv and yt-dlp inside."
            files={[['Linux', r?.gtk.linux]]} />
          <AppTile id="winui" tag="Windows" icon={<LayoutGrid className="size-5" />} title="Noctorium WinUI" body="The same, in a native WinUI 3 window for Windows, with a tray icon, media keys and Start with Windows."
            files={[['Windows', r?.winui.windows]]} />
          <AppTile id="rust" tag="Native" icon={<Zap className="size-5" />} title="Noctorium Rust" body="The same player as one small native program."
            files={[['Windows', r?.rust.windows], ['Linux', r?.rust.linux], ['macOS, Apple silicon', r?.rust.macArm], ['macOS, Intel', r?.rust.macIntel]]} />
          {r?.lite && (
            <AppTile id="lite" tag="Lightweight" icon={<Feather className="size-5" />} title="Noctorium Lite" body="Noctorium for Android in about 130 KB, for any phone from Android 5."
              files={[['Android', r.lite]]} />
          )}
          <AppTile id="stats" tag="Companion" icon={<ChartColumn className="size-5" />} title="Noctorium Stats" body="Your listening, in figures, from your Noctorium account."
            files={[['Windows', r?.stats.windows], ['Linux', r?.stats.linux], ['macOS, Apple silicon', r?.stats.macArm], ['macOS, Intel', r?.stats.macIntel], ['Android', r?.stats.android]]} />
          <AppTile id="account" tag="Companion" icon={<UserRound className="size-5" />} title="Noctorium Account" body="Your account's picture, password, two-step and scrobbling, without a browser."
            files={[['Windows', r?.account.windows], ['Linux', r?.account.linux], ['macOS, Apple silicon', r?.account.macArm], ['macOS, Intel', r?.account.macIntel], ['Android', r?.account.android]]} />
          <AppTile id="song-find" tag="Companion" icon={<AudioLines className="size-5" />} title="Noctorium Song Find" body="Which song is this? From the microphone or what is playing."
            files={[['Windows', r?.songFind.windows], ['Linux', r?.songFind.linux], ['macOS, Apple silicon', r?.songFind.macArm], ['macOS, Intel', r?.songFind.macIntel], ['Android', r?.songFind.android]]} />
        </div>
      </section>

      <SiteFooter classic={classic} />
    </main>
  );
}

function PlatformInstaller({ label, command }: { label: string; command: string }) {
  return (
    <>
      <h3 className="mb-2 text-sm font-medium text-muted-foreground">One-line installer</h3>
      <CopyCommand label={label} command={command} />
    </>
  );
}

/** One of the other apps: its name and what it is, opening to its files. */
function AppTile({ id, tag, icon, title, body, files }: { id: string; tag?: string; icon: React.ReactNode; title: string; body: string; files: Files }) {
  const list = present(files);
  return (
    <details id={id} className="group scroll-mt-24 rounded-2xl border border-border/75 bg-card/50 backdrop-blur-sm transition hover:border-primary/45 open:border-primary/45">
      <summary className="flex cursor-pointer list-none items-center gap-4 rounded-2xl p-4 outline-none focus-visible:ring-2 focus-visible:ring-primary/60 [&::-webkit-details-marker]:hidden">
        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/15 text-accent">{icon}</span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-foreground">{title}</span>
            {tag && <span className="rounded-full border border-border/70 bg-background/50 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">{tag}</span>}
          </span>
          <span className="mt-0.5 block text-sm text-muted-foreground">{body}</span>
        </span>
        <ChevronDown className="size-4 shrink-0 text-muted-foreground transition group-open:rotate-180" />
      </summary>
      <div className="divide-y divide-border/50 border-t border-border/50">
        {list.length ? list.map(({ label, file }) => (
          <a key={label} href={file.url} className="flex items-baseline justify-between gap-3 px-4 py-2.5 text-sm text-muted-foreground transition hover:bg-primary/5 hover:text-foreground">
            <span>{label}</span>
            <span className="shrink-0 text-xs opacity-60">{file.size}</span>
          </a>
        )) : <a href={RELEASES_PAGE} className="block px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground">On the releases page</a>}
      </div>
    </details>
  );
}
