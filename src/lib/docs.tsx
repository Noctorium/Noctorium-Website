import type { ReactNode } from 'react';
import Link from 'next/link';

/** Where a setting is in the desktop app, as Settings shows it: "Look › Player bar". */
function Setting({ children }: { children: ReactNode }) {
  return <span className="whitespace-nowrap rounded-md bg-muted px-1.5 py-0.5 text-[0.92em] text-foreground">{children}</span>;
}

export type DocPage = {
  slug: string;
  title: string;
  summary: string;
  /** "use" for listeners, "build" for people writing code against Noctorium. */
  group: 'use' | 'build';
  body: ReactNode;
};

/**
 * The docs, in the order the index lists them. Written from what the apps do in 0.74; a release that changes one of
 * these features changes its page in the same step as its notes.
 */
export const DOCS: DocPage[] = [
  {
    slug: 'getting-started',
    title: 'Getting started',
    summary: 'Install Noctorium, sign in to your music services and play your first song.',
    group: 'use',
    body: (
      <>
        <h2>Install</h2>
        <p>
          The <Link href="/download">download page</Link> picks the right file for your device. On a computer, the
          quickest way is one line in a terminal:
        </p>
        <pre>irm https://noctorium.xyz/install | iex</pre>
        <p>on Windows (PowerShell), or on macOS and Linux:</p>
        <pre>curl -fsSL https://noctorium.xyz/install | sh</pre>
        <p>
          Android phones, Android TV and Android Auto install from the APK on the download page, and can stay up to date
          through Obtainium. On a TV, follow <Link href="/docs/tv">Install on your TV</Link>. The iPhone and iPad app is not on the App Store: install the .ipa with AltStore or
          SideStore. Or skip installing and use the <a href="https://music.noctorium.xyz">web player</a>.
        </p>
        <h2>The first start</h2>
        <p>
          The first time it opens, Noctorium walks you through a short setup: a quick path that picks sensible defaults,
          or your own way through the look, your taste and the sound. Everything it asks can be changed later in
          Settings, and the search box at the top of Settings finds any setting by name, or by what you would call it.
        </p>
        <h2>Add your music</h2>
        <p>
          Search works without signing in to anything. Signing in to a service brings in your own library: its liked
          songs and playlists show up in Library and the sidebar. See <Link href="/docs/music-services">Music services</Link>.
        </p>
        <h2>Updates</h2>
        <p>
          The desktop apps and the Android apps look for a new version when you open them and every six hours, tell you
          when one is out, and update themselves when you say so. The switch for it
          is under <Setting>About › Updates</Setting>.
        </p>
      </>
    ),
  },
  {
    slug: 'tv',
    title: 'Install on your TV',
    summary: 'Put Noctorium on Android TV or Google TV with just the remote, then sign in and play.',
    group: 'use',
    body: (
      <>
        <h2>Will it work on my TV?</h2>
        <ul>
          <li><b>Android TV and Google TV:</b> yes, with Android 8 or newer. That covers TVs, sticks and boxes.</li>
          <li>
            <b>Fire TV:</b> it may work on models with Fire OS 7 or newer, but we have not tested it. Newer sticks with
            Vega OS cannot install apps from outside Amazon&apos;s store.
          </li>
          <li>
            <b>Samsung, 2020 and newer:</b> yes, with an app of its own that takes a computer to install. See{' '}
            <Link href="/docs/samsung-tv">Install on a Samsung TV</Link>.
          </li>
          <li>
            <b>LG, Roku and Apple TV:</b> there is no app. If the TV has a web browser, try{' '}
            <a href="https://music.noctorium.xyz/tv">music.noctorium.xyz/tv</a> in it. Otherwise plug in an Android TV or
            Google TV stick, or play from another device.
          </li>
          <li>
            <b>Any TV with a spare PC or a Raspberry Pi:</b> make that into a Noctorium TV box. See{' '}
            <Link href="/docs/tv-os">Turn a PC or Raspberry Pi into a Noctorium TV</Link>.
          </li>
        </ul>
        <h2>Install it</h2>
        <p>
          Noctorium is not in the TV&apos;s app store, so a free app called Downloader fetches it. You only do this once.
        </p>
        <ol>
          <li>On the TV, open the Play Store and install <b>Downloader by AFTVnews</b>.</li>
          <li>Open Downloader. If it asks to use your files, allow it: that is where it saves the download.</li>
          <li>
            In the address box, type this and press <b>Go</b>:
            <pre>noctorium.xyz/tv</pre>
            It always gives you the newest Noctorium for TV.
          </li>
          <li>
            When the download is done, the TV says it may not install apps from Downloader. Choose <b>Settings</b>, switch
            Downloader on, and press Back.
          </li>
          <li>Choose <b>Install</b>, then <b>Open</b>. If the question is gone, open the file again from Downloader&apos;s <b>Files</b>.</li>
        </ol>
        <p>
          Noctorium is now among your TV&apos;s apps. You can delete the downloaded file, and switch Downloader off again in
          the same place.
        </p>
        <h2>If the TV does not offer that switch</h2>
        <p>
          Look for <b>Install unknown apps</b> or <b>Unknown sources</b> in the TV&apos;s settings. The name and the place
          differ by brand: try <b>Apps › Security &amp; restrictions</b> first. If it is under <b>Developer options</b>, open
          the TV&apos;s <b>About</b> page and press OK on the build number seven times to make those appear.
        </p>
        <h2>Sign in</h2>
        <p>
          Search and radio work without signing in. To sign in, choose <b>Settings</b> in Noctorium&apos;s list on the left,
          then <b>Open sign-in and settings</b>. It works with the remote.
        </p>
        <p>
          For your Noctorium account there is no password to type on the TV: choose <b>Sign in with Discord or
          Telegram</b>, and the TV shows a code and an address. Open that address on your phone and type the code.
        </p>
        <h2>Play from your phone</h2>
        <p>
          With the same Noctorium account and the same network on both, the TV shows up under <b>Connect</b> on your phone or
          computer. Choose it to play there. See <Link href="/docs/connect">Connect and remote control</Link>.
        </p>
        <h2>Updates</h2>
        <p>
          Noctorium tells you when a new version is out and installs it when you say so. The first time, the TV asks you to
          let Noctorium install apps, the same way it asked for Downloader.
        </p>
        <h2>If something goes wrong</h2>
        <ul>
          <li>
            <b>Downloader cannot find the page:</b> check the spelling, and that the TV is online.
          </li>
          <li>
            <b>&quot;App not installed&quot;:</b> free up some space, and check that the TV has Android 8 or newer.
          </li>
          <li>
            <b>A warning that the app or its maker is unknown:</b> TVs show it for apps from outside their store. Go on only
            if the file came from <code>noctorium.xyz/tv</code>.
          </li>
        </ul>
      </>
    ),
  },
  {
    slug: 'samsung-tv',
    title: 'Install on a Samsung TV',
    summary: 'Sign the Noctorium app for your own Samsung TV and put it there from a computer.',
    group: 'use',
    body: (
      <>
        <p>
          <b>Nobody has tried this on a real Samsung TV yet.</b> The app was tested in the same browser version a 2020
          Samsung TV has. If you try it, please <a href="https://github.com/Noctorium/noctorium-tv-samsung/issues">tell us
          how it went</a>, with your TV&apos;s model.
        </p>
        <h2>First, the quick way</h2>
        <p>
          Open the TV&apos;s own <b>Internet</b> app and go to <a href="https://music.noctorium.xyz/tv">music.noctorium.xyz/tv</a>.
          That is the same Noctorium, with nothing to install. The app adds an icon among your apps and the remote&apos;s
          play and skip buttons.
        </p>
        <h2>What you need for the app</h2>
        <ul>
          <li>A Samsung TV from 2020 or newer, with its latest update.</li>
          <li>A computer on the same network, and about half an hour.</li>
          <li>A free Samsung account. Samsung makes everybody sign an app for their own TV, so we cannot do it for you.</li>
        </ul>
        <h2>1. Switch on Developer Mode on the TV</h2>
        <ol>
          <li>Open <b>Apps</b>, and in it <b>App Settings</b>.</li>
          <li>Type <b>12345</b> with the remote or the on-screen numbers. A small window opens.</li>
          <li>Switch <b>Developer mode</b> on, type your computer&apos;s IP address, and choose <b>OK</b>.</li>
          <li>Restart the TV.</li>
        </ol>
        <h2>2. Get Samsung&apos;s tools on the computer</h2>
        <ol>
          <li>
            Install <a href="https://developer.samsung.com/smarttv/develop/tools/tizen-studio.html">Tizen Studio</a>.
          </li>
          <li>In its <b>Package Manager</b>, add <b>Web CLI</b> and the <b>Samsung Certificate Extension</b>.</li>
          <li>
            Open <b>Tools › Device Manager</b>, then <b>Remote Device Manager</b> and <b>+</b>. Type the TV&apos;s IP address,
            choose <b>Add</b>, and switch its <b>Connection</b> on.
          </li>
        </ol>
        <h2>3. Make your certificate</h2>
        <ol>
          <li>Open <b>Tools › Certificate Manager</b>, press <b>+</b>, and choose <b>Samsung</b>, then <b>TV</b>.</li>
          <li>Name the profile <code>MyTV</code>.</li>
          <li>Create a new author certificate, and sign in with your Samsung account when it asks.</li>
          <li>Create a new distributor certificate. Press <b>+</b> next to your TV to fill in its ID (DUID), then <b>Finish</b>.</li>
          <li>Back in Device Manager, right-click the TV and choose <b>Permit to install applications</b>.</li>
        </ol>
        <p>Keep a copy of the certificate: a later version only installs over this one with the same certificate.</p>
        <h2>4. Sign Noctorium and install it</h2>
        <ol>
          <li>
            Download the <code>.wgt</code> file from{' '}
            <a href="https://github.com/Noctorium/noctorium-tv-samsung/releases/latest">the newest release</a>. It is a zip
            file: rename it to end in <code>.zip</code> and unpack it into a folder called <code>noctorium</code>.
          </li>
          <li>
            In a terminal beside that folder, sign it. The <code>tizen</code> command is in Tizen Studio&apos;s{' '}
            <code>tools/ide/bin</code> folder.
            <pre>tizen package -t wgt -s MyTV -- noctorium</pre>
          </li>
          <li>
            See what your TV is called, and install the app there with that name:
            <pre>{'sdb devices\ntizen install -t YOUR-TV --name Noctorium.wgt -- noctorium'}</pre>
          </li>
        </ol>
        <p>Noctorium is now among the TV&apos;s apps. You can switch Developer Mode off again.</p>
        <h2>Using it</h2>
        <p>
          Move with the arrows, press OK to choose and Back to go back. To sign in to your Noctorium account, open{' '}
          <b>Settings</b> and choose <b>Sign in with your phone</b>: scan the code and check that both screens show the same
          letters. New versions of Noctorium come by themselves, without installing again.
        </p>
        <h2>What it cannot do</h2>
        <ul>
          <li>It plays YouTube Music, YouTube and SoundCloud. The other services, radio and downloads are not in it.</li>
          <li>YouTube&apos;s own picture stays on the screen, and YouTube may show ads. Some songs may not play outside YouTube.</li>
        </ul>
        <h2>If something goes wrong</h2>
        <ul>
          <li><b>The TV refuses the app:</b> the certificate is usually why. Make sure it has this TV&apos;s DUID in it.</li>
          <li><b>The computer cannot find the TV:</b> check the IP address you typed in Developer Mode is still your computer&apos;s.</li>
          <li><b>&quot;Noctorium could not be reached&quot;:</b> the TV is offline. Press OK to try again.</li>
          <li><b>It stops opening one day:</b> Samsung&apos;s certificate may have run out. Make a new one and install again.</li>
        </ul>
      </>
    ),
  },
  {
    slug: 'tv-os',
    title: 'Turn a PC or Raspberry Pi into a Noctorium TV',
    summary: 'Noctorium TV OS: on a PC, from a USB stick or installed, or on a Raspberry Pi 4 or 5.',
    group: 'use',
    body: (
      <>
        <p>
          Noctorium TV OS is a small system that starts straight into Noctorium and does nothing else. You use it with the
          arrow keys, OK and Back, from a keyboard or a USB remote.
        </p>
        <p>
          <b>This is a beta.</b> We test it in virtual machines. Installing it erases the whole disk you choose, so keep it away from a
          disk with files you still need. Trying it from the USB stick changes nothing.
        </p>
        <h2>What you need</h2>
        <ul>
          <li>A 64-bit PC with 2 GB of memory or more. To install, also a disk of 8 GB or more.</li>
          <li>A USB stick of 2 GB or more. Everything on it is erased.</li>
          <li>A keyboard or a USB remote. Most PCs cannot hear the TV&apos;s own remote.</li>
          <li>The internet, by cable or Wi-Fi.</li>
        </ul>
        <h2>1. Make the USB stick</h2>
        <ol>
          <li>
            Download the file for a PC from{' '}
            <a href="https://github.com/Noctorium/noctorium-tv-os/releases/latest">the newest release</a>. Its name ends in{' '}
            <code>-pc.iso</code>.
          </li>
          <li>Install <a href="https://etcher.balena.io">balenaEtcher</a>, on Windows, a Mac or Linux.</li>
          <li>In Etcher, choose the file, then the USB stick, and press <b>Flash</b>.</li>
        </ol>
        <p>When it is done, Windows may offer to format the stick. Say no.</p>
        <h2>2. Start the PC from it</h2>
        <ol>
          <li>Turn the PC off, put the stick in, and turn it on.</li>
          <li>
            If it starts as usual, turn it on again while tapping the key for its start menu. That is often F12, F11, F9 or
            Esc. Then choose the USB stick.
          </li>
          <li>You see the Noctorium logo, and then a question about your language.</li>
        </ol>
        <p>Secure Boot can stay on.</p>
        <h2>3. Try it, or install it</h2>
        <ul>
          <li>
            <b>Try it</b> runs everything from the stick. It forgets your sign-in and settings when you turn it off.
          </li>
          <li>
            <b>Install</b> shows the disks in the PC, with their size and what is on them. Choose one, read the warning, and
            hold OK for three seconds. When it is done, take out the stick you started from and restart.
          </li>
        </ul>
        <h3>Onto a USB stick or an SD card</h3>
        <p>
          It can also live on a second USB stick or an SD card of 8 GB or more, and leave the PC&apos;s own disk alone. Put it
          in while the list of disks is open, and it shows up there. Afterwards it starts on any 64-bit PC you plug it into,
          and keeps your sign-ins, settings and downloads. The stick you started from is not in the list.
        </p>
        <h2>On a Raspberry Pi 4 or 5</h2>
        <p>
          <b>We have not been able to try this on a real Raspberry Pi yet.</b> If you do, please tell us how it went.
        </p>
        <ol>
          <li>Download the file whose name ends in <code>-pi.img.xz</code>, from the same page.</li>
          <li>
            Open <a href="https://www.raspberrypi.com/software/">Raspberry Pi Imager</a>, choose your model, then{' '}
            <b>Use custom</b> and the file, then a microSD card of 8 GB or more. Everything on the card is erased.
          </li>
          <li>If Imager offers to change settings, say no. They are for another system.</li>
          <li>Put the card in and turn the Raspberry Pi on. There is no installer: it asks for your language and Wi-Fi.</li>
        </ol>
        <p>
          Many TVs send their own remote through the HDMI cable. If yours does not work, look for HDMI-CEC in the TV&apos;s
          settings. Samsung calls it Anynet+, LG Simplink and Sony Bravia Sync.
        </p>
        <h2>After that</h2>
        <ul>
          <li>
            <b>Wi-Fi, Bluetooth, sound and screen size</b> are in <b>Settings</b>, under <b>System</b>. If you hear nothing,
            choose your TV under <b>Sound output</b>.
          </li>
          <li><b>Turning it off:</b> also in Settings, under System.</li>
          <li>
            <b>Updates</b> come by themselves once a day, for Noctorium and for the system. They start when nothing is
            playing.
          </li>
          <li><b>More for a song:</b> hold OK on it. You can play it next, put it in a playlist, start a radio and more.</li>
          <li>
            <b>Your Noctorium account:</b> in <b>Settings</b>, under <b>Account</b>. Scan the code with your phone, or sign in
            on the TV.
          </li>
          <li>
            <b>YouTube Music, SoundCloud, Spotify and others:</b> in <b>Settings</b>, under <b>Services</b>. The service&apos;s
            own page opens on the TV. Move with the arrows and press OK on a box to get letters to type with. Spotify also asks
            for an app of your own, which the screen explains.
          </li>
          <li>
            <b>Your phone as the remote:</b> turn it on under <b>Devices</b>. Then open <b>Connect</b> in Noctorium on your phone
            and choose the TV. Both need the same Noctorium account and the same network.
          </li>
          <li>
            <b>Firewall:</b> always on. It lets nobody in, except your own devices at home while the phone remote is on. See it
            in <b>Settings</b>, under <b>System</b>.
          </li>
        </ul>
        <h2>What it cannot do</h2>
        <ul>
          <li>It has no other apps, such as Netflix, and no web browser.</li>
          <li>It cannot share a disk with Windows. It always takes the whole disk.</li>
          <li>It cannot sign in to Apple Music or Tidal yet.</li>
        </ul>
        <p>
          If something does not work, please{' '}
          <a href="https://github.com/Noctorium/noctorium-tv-os/issues">tell us</a> which PC you have. Noctorium TV OS is based
          on Debian. Noctorium is not part of the Debian project.
        </p>
      </>
    ),
  },
  {
    slug: 'music-services',
    title: 'Music services',
    summary: 'Which services Noctorium plays from, and what signing in to each one adds.',
    group: 'use',
    body: (
      <>
        <p>
          Noctorium plays from YouTube Music, SoundCloud, Bandcamp, Spotify, Deezer, Tidal and Apple Music.
          It is not made by, or affiliated with, any of them. You use your own accounts, and they stay between your
          device and the service.
        </p>
        <h2>Signing in</h2>
        <p>
          Each service has its own page under <Setting>Services</Setting> in Settings. Signed in, your liked songs,
          playlists and saved albums join your Library and the sidebar.
        </p>
        <h2>Searching</h2>
        <p>
          Search looks across the services at once, and the filters above the results narrow it to one. You can also
          paste a link from any of them, or from TikTok, with <b>Paste link</b> in the sidebar.
        </p>
        <h2>Following artists</h2>
        <p>
          Press <b>Follow</b> on an artist&apos;s page, or by the player for a YouTube Music or SoundCloud song. Signed in to
          YouTube Music or SoundCloud, that follows them on your account there. On every other service, and signed out, it
          is a follow in Noctorium only; the button says which.
        </p>
        <p>
          Songs and albums that come out after that appear on Home, under <b>New songs</b> and{' '}
          <b>New albums and singles</b>. Noctorium looks once a day while it is open. To get a notification too, switch on{' '}
          <b>Say when an artist you follow has something new</b>: under <Setting>This device › Startup and tray</Setting> on a
          computer, and <Setting>Listening › Autoplay and the queue</Setting> on a phone.
        </p>
        <h2>On this day</h2>
        <p>
          Home also shows what you played on this date a month ago and a year ago, from the history on that device. Hide
          any part of Home under <Setting>Look › Home and browsing</Setting> on a computer, or{' '}
          <Setting>Look › Home</Setting> on a phone.
        </p>
        <h2>Opening links on Android</h2>
        <p>
          On an Android phone, a song, album or playlist link from YouTube, YouTube Music, SoundCloud, Spotify,
          Bandcamp, Deezer, Tidal or Apple Music can open straight in Noctorium and play, from a chat, a browser or
          anywhere else. Android only allows it once you say so: <Setting>This phone › On this phone › Open
          music links in Noctorium</Setting> takes you to the phone&apos;s <b>Open by default</b> page, where you turn on the links.
          Noctorium Lite does the same for YouTube, YouTube Music and SoundCloud links. On an iPhone, paste the link
          into Search instead.
        </p>
        <h2>Where the sound comes from</h2>
        <p>
          Some services do not let other apps stream their full songs. For those, Noctorium finds the same song on a
          service that does, and plays that. Your library, likes and playlists still come from your own account.
        </p>
      </>
    ),
  },
  {
    slug: 'noctorium-account',
    title: 'Your Noctorium account',
    summary: 'What the free account adds: listening stats, Jump back in on every device, a profile and friends.',
    group: 'use',
    body: (
      <>
        <p>
          Noctorium works without an account. A Noctorium account is free and optional, and adds the things that need
          a place to live between your devices. Make one at{' '}
          <a href="https://account.noctorium.xyz">account.noctorium.xyz</a>, or in the app under{' '}
          <Setting>You › Noctorium account</Setting>. You can sign in with an email and password, with Discord or with
          Telegram.
        </p>
        <h2>What it adds</h2>
        <ul>
          <li>
            <b>Listening stats:</b> how many songs you played, how many different ones and for how long, at{' '}
            <a href="https://stats.noctorium.xyz">stats.noctorium.xyz</a>.
          </li>
          <li>
            <b>Jump back in</b> on Home is the same on every device you are signed in on: your last ten songs.
          </li>
          <li>
            <b>A profile</b> with a username and picture. Other people can follow you; two people who follow each other
            are friends. Make your profile private, or stop it showing what you play, under{' '}
            <Setting>You › Your Noctorium profile</Setting>.
          </li>
          <li>
            <b>Friends on Home:</b> see what your friends are playing, play it too, or join their Listen Together room.
            It shows only friends who switched on <b>Show friends what I&apos;m playing</b> under{' '}
            <Setting>You › Your Noctorium profile</Setting>; it is off until you do.
          </li>
          <li>
            <b>Playlists made together</b> with your friends; see below.
          </li>
          <li>
            <b>The same settings everywhere:</b> switch it on under <Setting>You › Backup and sync</Setting> on each
            device. Themes, player bars, shortcuts, lyrics, sound and playback follow you; sign-ins and folders never do.
          </li>
          <li>
            <b>Connect</b> finds your other devices by your account. See <Link href="/docs/connect">Connect and remote control</Link>.
          </li>
          <li>
            <b>Linked services:</b> Discord and Telegram can show what you are playing, and Last.fm or ListenBrainz can
            scrobble it.
          </li>
        </ul>
        <h2>Your playlists on every device</h2>
        <p>
          Open <b>Settings</b>, then <b>Noctorium playlists</b>, and choose <b>Noctorium account</b>. Do the same on each
          device you are signed in on. Every Noctorium playlist is then the same on all of them. You can also keep them in
          your Google Drive or a synced folder instead.
        </p>
        <p>
          It covers Noctorium playlists, not local ones. To change one, open its menu in Library. An account keeps up to
          300 playlists and 5 MB. Without internet, your changes go out later. <b>Stop syncing</b> leaves the playlists
          on your device and asks whether to delete the copies on your account.
        </p>

        <h2>Likes</h2>
        <p>
          <b>Likes</b> is the first card in Library. It holds everything you liked on YouTube Music and SoundCloud, newest
          first, and every song you give a heart in Noctorium. The heart works on Bandcamp, Deezer, Apple Music and Tidal
          songs too; those are liked only in Noctorium.
        </p>
        <p>
          Taking a song out of Likes unlikes it on the service as well, and a song you unlike in the service&apos;s own app
          goes from Likes. With your playlists on your account, Likes is on all your devices, including those not signed in
          to YouTube Music or SoundCloud. YouTube Music does not say when you liked a song, so the first time the two
          lists are mixed one by one. Likes holds up to 10,000 songs, and a song liked on both services shows twice. It is
          in the Windows, Linux, Mac, Android phone and terminal apps.
        </p>

        <h2>Playlists made together</h2>
        <p>
          In Library, press <b>New playlist</b> (the + on a phone) and choose <b>Together with friends</b>. Or open a
          playlist you already have and choose <b>Make it together with friends</b>, which makes a shared copy and leaves
          yours as it is.
        </p>
        <p>
          Then press <b>Invite friends</b>. The invite waits at the top of their Library, where they join or decline it.
          Everybody in it can add, remove and move songs, and each song says who added it. Changes show for the others
          within about ten seconds while the playlist is open. Whoever made it can rename it, take people out or delete
          it; anybody else can leave.
        </p>
        <p>
          A playlist holds up to 500 songs and 20 people. Songs that are only on your device can&apos;t go in, and
          without internet you can play the last copy but not change it. This works on Windows, Linux, Mac and Android
          phones.
        </p>
        <h2>Backup without an account</h2>
        <p>
          <Setting>You › Backup and sync</Setting> also saves your settings to a file and restores them from one. It says
          what will change first, and you can undo it. The file holds no passwords or sign-ins.
        </p>
        <h2>Keeping it safe</h2>
        <p>
          On the account page you can turn on two-step verification with an authenticator app, with codes from
          Telegram, or both. Changing your password signs out every other device.
        </p>
        <h2>Deleting it</h2>
        <p>
          <b>Delete my account</b> on the account page removes the account and everything stored with it, for good.
          What is kept and why is in the <Link href="/privacy">privacy policy</Link>.
        </p>
      </>
    ),
  },
  {
    slug: 'servers',
    title: 'Servers run by other people',
    summary: 'Use Noctorium on a server somebody else runs, find people on any server, or host your own.',
    group: 'use',
    body: (
      <>
        <p>
          Your Noctorium account lives on a server. Ours is noctorium.xyz, and the apps use it unless you choose another.
          Anyone can run their own, and people on different servers can still find and follow each other. <b>This is a
          beta.</b>
        </p>
        <h2>Use another server</h2>
        <ol>
          <li>Sign out, if you are signed in. An account belongs to one server and cannot move.</li>
          <li>
            Open <Setting>You › Noctorium account</Setting>, and under <b>Server</b> press <b>Use another server</b>.
          </li>
          <li>Type its address, such as music.example.com, and press <b>Look it up</b>.</li>
          <li>Check its name, press <b>Use this server</b>, and sign in or create an account there. Some servers ask for an invite code.</li>
        </ol>
        <p>
          Whoever runs a server can see what is kept on it: your name, email, playlists, likes and what you play. Choose
          one you trust. <b>Go back to Noctorium&apos;s own</b> is in the same place.
        </p>
        <p>
          This works on Windows, Linux, Mac, Android phones and in the terminal. Android TV, the iPhone app, Noctorium Lite
          and the web player use noctorium.xyz only.
        </p>
        <h2>Find people on other servers</h2>
        <p>
          Search for people as usual: everybody who lets themselves be found shows up, whichever server they are on.
          Somebody elsewhere is shown with their server, like @bo@music.example.com. Typing that whole name finds them even
          if their server is not on the list. On other servers, a name here ends in @noctorium.xyz.
        </p>
        <p>
          You can follow them, become friends, see their profile and what they are playing. Listen Together and playlists
          made together do not work across servers yet. To not be found from other servers, switch off{' '}
          <b>Let people on other servers find me</b> under your Noctorium account.
        </p>
        <h2>Host your own</h2>
        <p>
          You need a computer that stays on, with Docker, and a domain if others are to reach it. The steps are in{' '}
          <a href="https://github.com/Noctorium/noctorium-server">noctorium-server on GitHub</a>. Without a domain it
          answers only on that computer, which is a good way to try it.
        </p>
      </>
    ),
  },
  {
    slug: 'connect',
    title: 'Connect and remote control',
    summary: 'Move the music between your devices, or control Noctorium from a browser on the same computer.',
    group: 'use',
    body: (
      <>
        <h2>Connect</h2>
        <p>
          <b>Connect</b> in the sidebar lists every device of yours with Noctorium open on the same network, and what
          each is playing. Choose one to move the music there, at the same second and with the whole queue, or to
          control it from where you are.
        </p>
        <h2>When a device does not show up</h2>
        <ul>
          <li>Both devices are signed in to the same Noctorium account.</li>
          <li>Both are on the same Wi-Fi or network. Guest networks often keep devices from seeing each other.</li>
          <li>On Windows, the network is set to Private, or the firewall allows Noctorium.</li>
          <li>On a phone, Noctorium is allowed to run in the background.</li>
        </ul>
        <p>
          If none of that helps, <b>Add a device by its address</b> on the Connect page finds a device by its IP address
          and port.
        </p>
        <h2>Control from a browser</h2>
        <p>
          <Setting>Look › Control from a browser</Setting> opens Noctorium&apos;s player page in a browser on the
          same computer, behind a key. For scripts, a Stream Deck and the like,{' '}
          <Setting>This device › Remote control</Setting> has an HTTP API at <code>http://localhost:6932</code>, off
          until you switch it on. Both listen only on this computer, never on your network or the internet.
        </p>
      </>
    ),
  },
  {
    slug: 'listen-together',
    title: 'Listen Together',
    summary: 'Hear the same song at the same moment as your friends, or let a party add songs from their phones.',
    group: 'use',
    body: (
      <>
        <p>
          <a href="https://listen.noctorium.xyz">Listen Together</a> plays the same track at the same moment for
          everyone in a room. Start a room and share its link; whoever opens it hears what you hear.
        </p>
        <ul>
          <li><b>PC</b>: your picture on Home, then <Setting>Listen together</Setting>. It is in the sidebar too, as <Setting>Together</Setting>.</li>
          <li><b>Phone</b>: your picture on Home, then <Setting>Listen together</Setting>. It is on the Connect tab too.</li>
          <li><b>Front ends and the browser</b>: <Setting>Listen together</Setting> in the sidebar.</li>
        </ul>
        <p>
          Everyone in a room needs a <a href="https://account.noctorium.xyz">Noctorium account</a>. To join one, paste its code or its
          link. Whoever started the room chooses if everyone can play, pause and skip.
        </p>
        <h2>Party queue</h2>
        <p>
          A party queue shows a QR code. Friends scan it with their phone, sign in with their Noctorium account and add
          songs to the queue from the browser. They don’t need the app.
        </p>
      </>
    ),
  },
  {
    slug: 'look',
    title: 'Making it yours',
    summary: 'Themes, colours, type, the player bar, Now playing and the app icon.',
    group: 'use',
    body: (
      <>
        <p>Everything about how Noctorium looks is under <Setting>Look</Setting> in Settings.</p>
        <ul>
          <li><Setting>Look › Theme and colours</Setting>: themes, your own accent colour, and day and night themes that switch on their own.</li>
          <li><Setting>Look › Typeface and text</Setting>: the language (English or Russian), the font and the size of the text.</li>
          <li><Setting>Look › Player bar</Setting>: which buttons it has and how the volume looks, or a premade bar.</li>
          <li><Setting>Look › Now playing</Setting>: the layout, lyrics and the visualiser.</li>
          <li><Setting>Look › Home and browsing</Setting>: what Home shows, card sizes, density and the sidebar.</li>
        </ul>
        <h2>Lyrics from Genius</h2>
        <p>
          Genius keeps its lyrics on its own site. Pick <b>Genius</b> above the lyrics and press <b>Show it here</b> to read
          that page inside Noctorium, on Windows, Linux, Mac and Android phones. It goes along to the next song until you
          close it, and its ads are left out. When Genius&apos;s search comes up instead, press your song in it.
        </p>
        <h2>Lyrics you cannot read</h2>
        <p>
          When lyrics are in Japanese, Korean, Chinese, Russian, Greek or another script, press <b>Latin letters</b> above
          them to see how each line is said. It is not a translation, and a Japanese reading can be wrong now and then.
        </p>
        <h2>Sharing a theme</h2>
        <p>
          A theme of your own colours can be copied as a short code starting with <code>NOCT1-</code>. Paste
          someone&apos;s code to get their theme. The same codes work in every Noctorium app.
        </p>
      </>
    ),
  },
  {
    slug: 'front-ends',
    title: 'Front ends and the overlay',
    summary: 'Use Noctorium through another window (Electron, Tauri, WinUI, GTK, Rust or Slint), and the in-game overlay.',
    group: 'use',
    body: (
      <>
        <h2>Front ends</h2>
        <p>
          A front end is a different window for Noctorium: the same music, queue and settings, drawn another way.
          Noctorium keeps playing; the front end shows it and controls it. Pick one under{' '}
          <Setting>Look › Front end</Setting>, download it there, and open it.
        </p>
        <ul>
          <li><b>Electron</b> and <b>Tauri</b>: Windows, macOS and Linux.</li>
          <li><b>WinUI</b>: native Windows 11.</li>
          <li><b>GTK</b>: native Linux (GNOME).</li>
          <li><b>Rust</b>: a light window drawn with egui, on Windows, macOS and Linux.</li>
          <li>
            <b>Slint</b>: also Rust, and closest to Noctorium&apos;s own look, on Windows, macOS and Linux. It works without
            3D graphics too. From Noctorium 0.81 on.
          </li>
        </ul>
        <p>
          <b>Open with Noctorium</b> on the same page makes a front end open in place of Noctorium&apos;s own window
          every time. When you close it, Noctorium stays in the tray if <Setting>This device › Startup and tray</Setting>{' '}
          says so, and quits otherwise.
        </p>
        <p>
          A front end you have downloaded keeps itself up to date, and so does the overlay. An update waits until you
          close it, and <b>Keep front ends up to date</b> on the same page switches that off.
        </p>
        <h2>Noctorium Overlay</h2>
        <p>
          The overlay shows what is playing on top of your other windows and games. <b>Alt+Shift+N</b> brings up its
          controls, and <b>Alt+Shift+O</b> opens a full-screen layer with the player, queue, search, lyrics and your
          library; press it again, or Esc, to go back to your game. Change both under{' '}
          <Setting>Look › Noctorium Overlay</Setting>.
        </p>
        <p>
          With more than one screen, choose the overlay's under{' '}
          <Setting>Look › Noctorium Overlay › Screen</Setting>, on Windows and Linux. Switch the overlay on once to see
          your screens there.
        </p>
        <p>
          The overlay is a window on top, never anything put inside a game, so anti-cheat is not touched. It works over
          games in windowed or borderless mode; exclusive full screen hides it.
        </p>
      </>
    ),
  },
  {
    slug: 'terminal',
    title: 'Noctorium in the terminal',
    summary: 'The whole player in a terminal: install it, the keys, sharp covers and the settings worth knowing.',
    group: 'use',
    body: (
      <>
        <p>
          Noctorium CLI is the same player in a terminal: every service, your library, lyrics, the queue and the
          themes. The one-line installer on the <Link href="/download">download page</Link> offers it. Then run{' '}
          <code>noctorium</code>.
        </p>
        <h2>Finding your way</h2>
        <ul>
          <li><code>1</code> to <code>8</code> go to the pages, <code>/</code> searches, <code>Enter</code> plays.</li>
          <li><code>Space</code> pauses, <code>n</code> and <code>p</code> skip, <code>+</code> and <code>-</code> set the volume, <code>m</code> mutes.</li>
          <li><code>?</code> lists every key. <Setting>Settings › Keys</Setting> changes them. The mouse works too.</li>
        </ul>
        <h2>Covers</h2>
        <p>
          In a terminal that can show pictures, covers are real pictures: Windows Terminal 1.22 and newer, kitty,
          Ghostty, WezTerm, iTerm2, foot and others. Noctorium asks the terminal, so there is nothing to set up. Songs
          in a list then have a small cover too.
        </p>
        <p>
          Everywhere else, and inside tmux, covers are drawn in blocks, four pixels to a character. <b>Covers</b> in
          Settings changes how they are drawn or hides them, and <b>Covers in lists</b> turns the small ones off.
        </p>
        <h2>Without opening the player</h2>
        <pre>{`noctorium play <words or a link>
noctorium search <words>
noctorium login --from-desktop
noctorium help`}</pre>
        <p>
          <code>login --from-desktop</code> copies the sign-ins from Noctorium on the same computer.
        </p>
      </>
    ),
  },
  {
    slug: 'offline',
    title: 'Offline and saving music',
    summary: 'Keep songs for when there is no connection, and where they are saved.',
    group: 'use',
    body: (
      <>
        <p>
          <b>Downloads</b> in the sidebar keeps songs, albums and playlists for listening offline. Where they are saved,
          is under <Setting>This device › Saving music</Setting>. Saved songs are MP3s, tagged with their cover.
        </p>
        <h2>Song cache</h2>
        <p>
          While a song plays, Noctorium loads the whole of it, and the next song ahead, so a short drop in the
          connection does not stop the music and skipping is instant. Songs can also be kept as they play, to play
          again at once and offline: <Setting>Listening › Engine and song cache</Setting>.
        </p>
      </>
    ),
  },
  {
    slug: 'song-find',
    title: 'Song Find',
    summary: 'Find out what song is playing around you, or in a video, and play it in Noctorium.',
    group: 'use',
    body: (
      <>
        <p>
          Song Find is a separate small app, on the download page, that listens to a song playing around you, or to
          your computer&apos;s own sound, and tells you what it is, so you can play it in Noctorium.
        </p>
        <p>
          A TikTok link works too: paste it in Noctorium&apos;s <b>Paste link</b> and it finds the song the video uses.
        </p>
      </>
    ),
  },
  {
    slug: 'troubleshooting',
    title: 'Troubleshooting',
    summary: 'No sound, a song that will not play, a front end that will not open, and how to report a bug.',
    group: 'use',
    body: (
      <>
        <h2>A song will not play, or stops part way</h2>
        <p>
          Services change how they stream now and then, and Noctorium ships a fix, usually within a day: let it
          update, under <Setting>About › Updates</Setting>. You can also try the other engine under{' '}
          <Setting>Listening › Engine and song cache</Setting>: the original or the Noctorium engine.
        </p>
        <h2>No sound</h2>
        <ul>
          <li>Check the volume in Noctorium and your computer&apos;s sound output.</li>
          <li>
            Try the other player under <Setting>Listening › Engine and song cache</Setting>: mpv, or Noctorium&apos;s
            own.
          </li>
        </ul>
        <h2>The window on Linux looks wrong with my desktop</h2>
        <p>
          From 0.81 on, Noctorium draws its own title bar on Linux. To have your desktop&apos;s back, switch off{' '}
          <Setting>This device › Startup and tray</Setting> › <b>Noctorium&apos;s own title bar</b>. The Glass theme always
          draws its own.
        </p>
        <h2>A front end says it is not downloaded</h2>
        <p>
          In Noctorium 0.75 and older, each front end belonged to one version of Noctorium and had to be downloaded again
          after every update. Update Noctorium: from 0.76 on, front ends stay and update themselves.
        </p>
        <h2>A device is missing from Connect</h2>
        <p>See <Link href="/docs/connect">Connect and remote control</Link>.</p>
        <h2>Reporting a bug</h2>
        <p>
          Tell us on <a href="https://discord.gg/TfePG6mzhM">Discord</a>, with what you did just before.{' '}
          <Setting>About › Diagnostics</Setting> checks that yt-dlp, mpv and storage are working; include what it says.
        </p>
        <p>
          If Noctorium closed by itself, it says so at the next start and offers <b>Report</b>, which opens a filled-in
          page on GitHub for you to read and send. Nothing is sent by itself.
        </p>
      </>
    ),
  },
  {
    slug: 'build-a-front-end',
    title: 'Build a front end',
    summary: 'Draw your own window for Noctorium over its local connection.',
    group: 'build',
    body: (
      <>
        <p>
          Every front end talks to Noctorium the same way: a WebSocket on this computer that sends what Noctorium shows
          (the player, the queue, Home, your library, the look and the settings) and takes commands back. Noctorium
          only listens on <code>127.0.0.1</code>, with a key, so nothing on your network can reach it.
        </p>
        <h2>Where to start</h2>
        <ul>
          <li>
            <a href="https://github.com/Noctorium/noctorium-frontends">noctorium-frontends</a> holds every front end,
            and <code>client/</code>, a Rust crate that connects, reconnects and keeps the state for you.
          </li>
          <li>
            <code>WIRE.md</code> in Noctorium-Base is the contract: every part and every command, with an example of
            each. Its fixtures are real messages to test a parser against.
          </li>
          <li>
            <code>client/reference/</code> has pictures of each of Noctorium&apos;s pages, for matching the layout.
          </li>
        </ul>
        <h2>Shipping one</h2>
        <p>
          Front ends have versions of their own, published in{' '}
          <a href="https://github.com/Noctorium/noctorium-frontends/releases">noctorium-frontends</a>, which is where{' '}
          <Setting>Look › Front end</Setting> downloads them from. Each release says which number of the wire it speaks,
          with a file named <code>wire-1</code>, and Noctorium takes the newest one with its own number. The number only
          goes up when something older would break; <code>WIRE.md</code> says when. Ideas and questions go on{' '}
          <a href="https://discord.gg/TfePG6mzhM">Discord</a>.
        </p>
      </>
    ),
  },
];

export function docBySlug(slug: string): DocPage | undefined {
  return DOCS.find((d) => d.slug === slug);
}
