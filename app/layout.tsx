import './globals.css';
import Script from 'next/script';
import { Archivo, Caveat, IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google';
import type { Metadata, Viewport } from 'next';
import SheetFrame from '@/lib/components/SheetFrame';
import GridSnap from '@/lib/components/GridSnap';
import Nav from '@/lib/components/Nav';
import Footer from '@/lib/components/Footer';

/* Display face: a plain technical grotesk, the lettering of a drawing set.
   Italic is kept for the one emphasised phrase in the hero. */
const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-archivo',
  display: 'swap',
});

const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plex-sans',
  display: 'swap',
});

/* the hand for static notes on the project sketches (animated notes use
   Tegaki's own Caveat bundle). Not preloaded: only the home page uses it, and
   its notes are written seconds after the page shows. */
const hand = Caveat({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-hand',
  display: 'swap',
  preload: false,
});

/* Mono carries every label on the sheet (eyebrows, title block, zone marks),
   so 500 is back for the title-block values. */
const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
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
  /* the mark: the boxed AR monogram (identity/mark.svg, which follows the
     system's dark mode); the .ico for browsers without SVG favicons */
  icons: {
    icon: [
      { url: '/identity/mark.svg', type: 'image/svg+xml' },
      { url: '/identity/mark.ico', sizes: '16x16 32x32 48x48' },
    ],
    apple: '/identity/apple-touch-icon.png',
  },
};

/* Static SSR default (light — the site's default). The theme deliberately
   ignores prefers-color-scheme, so a media-variant list here would desync
   from a toggled page; ThemeToggle keeps this <meta> in step on mount + click. */
export const viewport: Viewport = {
  themeColor: '#f3f2ec',
};

/* Applied before first paint so a returning dark-mode visitor never sees a
   flash of the light theme. Light is the default, so this only ever adds the
   attribute — never removes it. Static export: no server, no cookie. */
const themeInit = `try{if(localStorage.getItem('theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${plexSans.variable} ${plexMono.variable} ${hand.variable}`}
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
        <SheetFrame />
        <Nav />
        <main>{children}</main>
        <Footer />
        <GridSnap />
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
