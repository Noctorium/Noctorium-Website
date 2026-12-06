import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

// Fetched at build time and served from this site, so a visit asks Google for nothing.
const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });

/*
 * Where this is served from, which the social preview needs spelled out.
 *
 * Without it Next resolves the card image against localhost and the link unfurls blank everywhere it is
 * pasted. Vercel sets the variable on a deployment; the fallback is only for a build on somebody's laptop.
 */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? `https://${process.env.NEXT_PUBLIC_SITE_URL.replace(/^https?:\/\//, '')}`
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://noctorium.xyz';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Noctorium — one player for all your music',
  description:
    'A music player for YouTube Music, SoundCloud, Bandcamp, Spotify, VK Music, Apple Music, Deezer and Tidal ' +
    'together. Your own accounts, ' +
    'your own likes and playlists, on Windows, macOS, Linux and Android, in a terminal, or right in your browser.',
  icons: { icon: '/favicon.ico' },
  openGraph: {
    title: 'Noctorium',
    description: 'One player for YouTube Music, SoundCloud, Bandcamp, Spotify, VK Music, Apple Music, Deezer and Tidal.',
    images: ['/noctorium.png'],
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`dark ${inter.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
