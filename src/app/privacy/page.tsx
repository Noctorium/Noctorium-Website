import type { Metadata } from 'next';
import Link from 'next/link';
import { DocLayout } from '@/components/doc-layout';
import { DISCORD, GITHUB } from '@/components/site-chrome';

export const metadata: Metadata = {
  title: 'Privacy policy — Noctorium',
  description: 'What the Noctorium account keeps about you, why, who else sees it, and how to delete it.',
};

/**
 * Written from what the account server, the stats service and the RPC servers store (their db/schema.sql). A change
 * to what they keep changes this page in the same step, with a new date.
 */
export default function Privacy() {
  return (
    <DocLayout title="Privacy policy" current="privacy">
      <p className="lead">Last updated 2 January 2027.</p>
      <p>
        This page covers the <b>Noctorium account</b> (account.noctorium.xyz) and the services built on it: listening
        stats, profiles, Connect, and the Discord, Telegram, Last.fm and ListenBrainz links. Noctorium is a free,
        open-source project. The code that stores everything below is public on{' '}
        <a href={GITHUB}>GitHub</a>, so you can check this page against it.
      </p>
      <p>
        The short version: we keep what the features need, nothing to show you ads, and we never sell anything. Delete
        your account and it is all gone.
      </p>

      <h2>Without an account</h2>
      <p>
        Noctorium works without an account, and then none of this applies. Music comes straight from the services you
        use, under their own privacy policies. The apps check GitHub for updates. Noctorium Lite, the iPhone app and the{' '}
        <a href="https://music.noctorium.xyz">web player</a> search through music.noctorium.xyz, which keeps nothing
        but the hosting&apos;s ordinary request logs (see below). Your library, likes and settings in the apps stay on
        your device.
      </p>
      <p>
        If you switch on <b>Latin letters</b> for lyrics, the lines of a song in another script are sent to
        music.noctorium.xyz to be written out, without your account or the song&apos;s name. They are not kept or logged
        there; your device keeps the answer.
      </p>
      <p>
        While <b>Genius</b> is the source shown for lyrics, the song&apos;s title and artist are sent to
        music.noctorium.xyz, which asks Genius where the song&apos;s page is. It goes without your account, and is not
        kept or logged there. The page itself is Genius&apos;s own, with its cookies, and opens only when you ask for it.
        Noctorium stops other companies&apos; ads and trackers on it from loading. <a href="https://genius.com/static/privacy_policy">Genius&apos;s privacy policy</a> applies to the page.
      </p>
      <p>
        If an app crashes, it writes what went wrong to a file on your device. It is never sent by itself: you can read
        it and choose to post it on GitHub, where everybody can see it. It holds the error, the app&apos;s version, your
        system and the page that was open, and no song names, addresses or sign-ins.
      </p>

      <h2>What the account keeps</h2>
      <table>
        <thead>
          <tr><th>What</th><th>Why</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>Your email address, display name and username</td>
            <td>To sign you in and to show your profile. An account made with Telegram has no email.</td>
          </tr>
          <tr>
            <td>Your password, as a scrypt hash</td>
            <td>To check it when you sign in. The password itself is never stored.</td>
          </tr>
          <tr>
            <td>Your profile picture, if you add one</td>
            <td>To show on your profile and in the apps.</td>
          </tr>
          <tr>
            <td>
              Each song you play while signed in: the service, the song&apos;s id, title and artist, how long you
              listened and when
            </td>
            <td>Your listening stats. Totals are counted from these, so they can always be corrected.</td>
          </tr>
          <tr>
            <td>What you are playing now, and your last ten songs</td>
            <td>The &ldquo;now playing&rdquo; on your profile, and Jump back in on all your devices.</td>
          </tr>
          <tr>
            <td>Who you follow and who follows you; whether your profile is private; whether it shows your listening</td>
            <td>Profiles and friends.</td>
          </tr>
          <tr>
            <td>
              Whether your friends see what you play now, and, only while that is on, the code of the Listen Together
              room you are in
            </td>
            <td>The Friends row on their Home. Off until you switch it on.</td>
          </tr>
          <tr>
            <td>
              Your app settings, if you switch on &ldquo;Keep my settings the same everywhere&rdquo;: themes, looks,
              shortcuts, lyrics, sound and playback, and the artists you follow in Noctorium
            </td>
            <td>To give your other devices the same ones. Never sign-ins, folders or device names.</td>
          </tr>
          <tr>
            <td>
              Playlists you make together with friends: the name, the songs in it, who added each one, and who is in it or
              invited
            </td>
            <td>To show everybody in it the same playlist.</td>
          </tr>
          <tr>
            <td>
              Your own Noctorium playlists, only if you choose <b>Noctorium account</b> under Settings â€º Noctorium
              playlists: their names, the songs in them, when they were last changed and on which device. Also that you
              deleted one, for up to 90 days. <b>Likes</b> is one of them: the songs you liked in Noctorium, YouTube Music
              and SoundCloud, when you liked each, and which you unliked
            </td>
            <td>
              To keep them the same on all your devices. Otherwise your own playlists are never sent to the account
              server.
            </td>
          </tr>
          <tr>
            <td>Whether people on other Noctorium servers may find you</td>
            <td>
              Other people can run Noctorium servers too. Unless you switch this off, people there can find your name,
              username and picture.
            </td>
          </tr>
          <tr>
            <td>
              People on other servers who follow somebody here or are followed from here: their name, username, picture
              and server
            </td>
            <td>To show them to whoever follows them or is followed by them.</td>
          </tr>
          <tr>
            <td>The list of people on other servers who let themselves be found, sent to us by those servers</td>
            <td>So that everybody can be found by name, whichever server they are on.</td>
          </tr>
          <tr>
            <td>Your Discord or Telegram account id and name, if you sign in with them</td>
            <td>To sign you in with them.</td>
          </tr>
          <tr>
            <td>Two-step verification settings: the authenticator secret (encrypted) and backup codes (hashed)</td>
            <td>To ask for your codes when you sign in.</td>
          </tr>
          <tr>
            <td>When the account was made</td>
            <td>Shown on the account page.</td>
          </tr>
        </tbody>
      </table>

      <h2>Linked services</h2>
      <p>These are kept only if you link them, and stop the moment you unlink.</p>
      <ul>
        <li>
          <b>Discord status:</b> your Discord account id, name and the access tokens Discord gives us (encrypted), so
          your Discord status can show what you are playing.
        </li>
        <li>
          <b>Telegram status:</b> your Telegram account id and name, and a session (encrypted) that lets us change your
          Telegram bio to show what you are playing. We keep the bio you had before and put it back when the music
          stops.
        </li>
        <li>
          <b>Last.fm and ListenBrainz:</b> your username there and the key they give us (encrypted), so the songs you
          play are scrobbled to them. What they do with your scrobbles is up to their own policies.
        </li>
        <li>
          <b>Stats bot for Telegram:</b> knows you by the Telegram account you sign in to Noctorium with. It shows your
          stats to you, and posts them in a chat only when you do.
        </li>
      </ul>

      <h2>Who can see what</h2>
      <ul>
        <li>
          <b>Your profile</b> is seen only by people signed in to a Noctorium account. A public profile shows them your
          name, username, picture, what you play now and your last plays. A private one shows the rest only to your
          friends (people you follow who follow you back).
        </li>
        <li>
          You can stop your profile showing your listening at all under <b>Your Noctorium profile</b> in the app, or on
          the account page.
        </li>
        <li>
          <b>Your friends</b> see what you play now, and can join your Listen Together room, only if you switch on{' '}
          <b>Show friends what I&apos;m playing</b>. Nobody else is ever given the room&apos;s code. Switching it off
          removes it at once.
        </li>
        <li>
          <b>A playlist made together</b> is seen only by the people in it: its songs, who added each one, and the name,
          username and picture of everybody in it. Somebody invited sees only its name and who invited them until they
          join.
        </li>
        <li>
          <b>Your own playlists</b>, if you keep them on your account, are shown to nobody else.
        </li>
        <li>
          <b>People on other Noctorium servers</b> see what people here see: your public profile, or only your name,
          username and picture if it is private. If you follow somebody there, or they follow you, their server is told
          your name, username and picture and keeps a copy. Friends there see what you play if you show it to friends. A
          server run by somebody else has its own rules, and may not delete what it was told when we do; when you delete
          your account, we tell the servers that know you.
        </li>
        <li>Your email address, stats and linked services are never shown to anybody else.</li>
        <li>
          <b>Connect</b> gives your devices a key, worked out from your account, to find each other on your own
          network. It is never stored, and the devices talk to each other directly.
        </li>
      </ul>

      <h2>Servers run by other people</h2>
      <p>
        Anyone can run a Noctorium server of their own, and the apps can use one instead of ours. This page is about
        ours, noctorium.xyz. On another server, whoever runs it can see what is kept there, and decides how it is
        handled. The app says so before you sign in. Such servers send us the name, username and picture of their people
        who let themselves be found, for the search described above.
      </p>

      <h2>Who else handles it</h2>
      <ul>
        <li>
          <b>Vercel</b> runs the servers, and <b>Neon</b> runs the database. Both may be in a different country from
          yours.
        </li>
        <li>
          Vercel keeps ordinary request logs, including IP addresses, for a short time, for running and protecting the
          service. To slow down people guessing passwords, we count sign-in attempts per IP address, but store only a
          scrambled (hashed) form of it, and the count resets within an hour.
        </li>
        <li>Discord, Telegram, Last.fm and ListenBrainz, only if you link them, as above.</li>
      </ul>
      <p>There are no ads, no analytics, no tracking pixels, and nothing is sold or shared for marketing.</p>

      <h2>Cookies</h2>
      <p>
        The account site sets only the cookies it needs to work: one that keeps you signed in (for up to 90 days, or
        until you sign out), and short-lived ones while you sign in with Telegram or enter two-step codes. No other
        cookies, and none from anybody else. The apps keep a sign-in token on your device instead.
      </p>

      <h2>How long it is kept, and deleting it</h2>
      <p>
        Everything is kept while you have the account. <b>Delete my account</b> on the account page deletes the account
        and everything above at once, for good: your plays, stats, profile, picture, follows, settings, playlists and linked services. Unlinking a
        service deletes what was kept for it, and <b>Delete them from my account</b> under Backup and sync in the app
        deletes the settings alone. <b>Stop syncing</b>, then <b>Stop and delete them</b>, under Noctorium playlists
        deletes the playlists kept there and leaves them on your device. In playlists made together, deleting your account takes out the songs you added and you;
        one you made goes to whoever has been in it longest, or is deleted if nobody else is. Leaving one keeps what you
        added there for the others. Copies may remain in the database&apos;s backups for a short time until
        they roll over.
      </p>

      <h2>Your rights</h2>
      <p>
        You can see your data on the account page and your stats page, change it there, and delete it. If you want a
        copy of what is stored about you, or have any question about this policy, ask us on{' '}
        <a href={DISCORD}>Discord</a> or open an issue on <a href={GITHUB}>GitHub</a>. Depending on where you live
        (for example in the EU or UK) you may have further rights over your data, including to complain to your data
        protection authority.
      </p>

      <h2>Children</h2>
      <p>The Noctorium account is not meant for children under 13, and we do not knowingly keep accounts for them.</p>

      <h2>Changes</h2>
      <p>
        If what we keep changes, this page changes with it, with a new date at the top. Big changes are announced in
        the release notes. See also the <Link href="/docs/noctorium-account">account docs</Link>.
      </p>
    </DocLayout>
  );
}
