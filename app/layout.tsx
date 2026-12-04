import './globals.css';
import Script from 'next/script';
import { Newsreader, IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google';
import type { Metadata, Viewport } from 'next';
import Atmosphere from '@/lib/components/Atmosphere';
import Nav from '@/lib/components/Nav';
import Footer from '@/lib/components/Footer';

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
  display: 'swap',
});

/* Weights here are the ones the CSS actually asks for. 300 was dropped: every
   `font-weight: 300` in the repo is on an <h1> .title, which is Newsreader. */
const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plex-sans',
  display: 'swap',
});

/* Mono is only ever used at its default weight (.eyebrow and the caption/kicker
   rules), so 500 was dropped. */
const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Adam Rendo',
    template: '%s | Adam Rendo',
  },
  description:
    'The official home of Adam Rendo — creator of beautiful and fun apps and digital art.',
  keywords: [
    'Adam Rendo',
    'Celestial Sounds',
    'Authorlytica',
    'indie games',
    'melancholic art',
    'sound design',
    'charcoal drawing',
  ],
  authors: [{ name: 'Adam Rendo', url: 'https://adamrendo.com' }],
  creator: 'Adam Rendo',
  publisher: 'Adam Rendo',
  metadataBase: new URL('https://adamrendo.com'),
  /* Only the site-wide constants live here. No title/description/url: those
     inherit into every route and would stamp the homepage's identity on all of
     them. Left off, Next derives og:title and og:description from each page's
     own title and description. */
  openGraph: {
    siteName: 'Adam Rendo',
    images: [
      {
        url: '/identity/banner_mini.webp',
        width: 1200,
        height: 630,
        alt: 'Adam Rendo branding image',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  /* No title/description here on purpose: Next replaces the whole `twitter`
     object rather than merging it, so anything set here would show on every
     page. Left off, X falls back to each page's own og:title / og:description.
     Canonicals live on the pages too — a canonical here inherits everywhere
     and would point all 12 routes at the homepage. */
  twitter: {
    card: 'summary_large_image',
    images: ['/identity/banner_mini.webp'],
  },
  icons: {
    icon: '/identity/favicon_v2.ico',
  },
};

/* Static SSR default (light — the site's default). The theme deliberately
   ignores prefers-color-scheme, so a media-variant list here would desync
   from a toggled page; ThemeToggle keeps this <meta> in step on mount + click. */
export const viewport: Viewport = {
  themeColor: '#f8f0e3',
};

/* Applied before first paint so a returning dark-mode visitor never sees a
   flash of the light theme. Light is the default, so this only ever adds the
   attribute — never removes it. Static export: no server, no cookie. */
const themeInit = `try{if(localStorage.getItem('theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${plexSans.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'WebSite',
                  name: 'Adam Rendo',
                  url: 'https://adamrendo.com',
                },
                {
                  '@type': 'Person',
                  name: 'Adam Rendo',
                  url: 'https://adamrendo.com',
                  jobTitle: 'Software Artist',
                  description: 'European software artist and indie developer.',
                },
              ],
            }),
          }}
        />
        <Atmosphere />
        <Nav />
        <main>{children}</main>
        <Footer />
        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id="bbb59f00-a6aa-4b12-8385-3efc031311b9"
          /* lazyOnload, not afterInteractive: the latter makes Next emit a
             <link rel="preload"> for it in <head>, putting a third-party DNS +
             TLS handshake ahead of our own assets. Umami still records the
             pageview. */
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
