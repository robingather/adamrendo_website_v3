import type { Project } from '@/lib/types';

/**
 * `tagline` is the design's voice (artboard 1a). `body` keeps v1's longer copy
 * from app/HomePageClient.tsx for future use. Hrefs are v1's real ones.
 */
export const PROJECTS: Project[] = [
  {
    slug: 'authorlytica',
    name: 'Authorlytica',
    logo: '/projects/al/icon.svg',
    logoFit: 'contain',
    kicker: "Writing tracker - web-app",
    tagline:
      "Authorlytica is a writing tracker that turns daily word counts into streaks, graphs, and more analytics. See what kind of writer you are, cheer on friends, and find the motivation to finish your book. So far over 400 writers have tracked more than 4 million words.",
    body: [
      'A writing companion app turns your daily effort into visible momentum.',
      'Track writing sessions, streaks, and progress through clean graphs, beating personal bests, and achieving milestones. No installs. No setup. Works everywhere.',
      'Most writing progress goes unnoticed, or is only tracked with a single wordcount. Authorlytica makes the momentum of your effort visible and makes finishing inevitable.',
      "I'm a writer myself. When the app is out of beta, I'll finish my own book using Authorlytica.",
    ],
    image: {
      src: '/projects/al/al_laptop_new.webp',
      alt: 'Authorlytica on a laptop',
    },
    sketch: 'nib',
    composition: {
      kind: 'scatter',
      // back-to-front paint order: wide chart first, portrait rewind on top
      layers: [
        {
          src: '/projects/al/progressgraph-920.webp',
          alt: 'Line chart of words written building toward a project target',
          width: 920,
          height: 403,
        },
        {
          src: '/projects/al/streakchart-920.webp',
          alt: 'Calendar streak of consecutive writing days',
          width: 920,
          height: 690,
        },
        {
          src: '/projects/al/rewind-920.webp',
          alt: 'Year in review summary of writing activity',
          width: 920,
          height: 1150,
        },
      ],
    },
    links: [
      { label: 'Open Authorlytica', href: 'https://app.authorlytica.com' },
      { label: 'Learn more', href: 'https://authorlytica.com' },
    ],
  },
  {
    slug: 'museum-timer',
    name: 'Museum timer',
    logo: '/projects/mt/mt_icon.webp',
    logoFit: 'cover',
    kicker: 'focus timer - web app',
    tagline:
      'A pixel-art focus timer set in a museum gallery at night. Pick a length, light the candles, and watch the room fill with light as you work. The sky follows the sun where you are, and every candle you burn unlocks new looks for the room.',
    body: [
      'A focus timer set in a museum gallery at night.',
      'Set a length, light the candles, and work while they burn down. Longer sessions grow the room with sconces, candelabras, and a chandelier.',
      'Candles you burn unlock new wallpaper, metals, floors, and cloth. The window shows the real sky for your location.',
    ],
    image: {
      src: '/projects/mt/mt_room.webp',
      alt: 'A pixel-art gallery at night with lit candles, paintings, and an arched window',
    },
    sketch: 'candelabra',
    composition: {
      kind: 'relics',
      layers: [
        {
          src: '/projects/mt/mt_1.webp',
          alt: 'A pixel-art candelabra with three lit candles',
          width: 216,
          height: 600,
        },
        {
          src: '/projects/mt/mt_2.webp',
          alt: 'A pixel-art moon',
          width: 72,
          height: 72,
        },
        {
          src: '/projects/mt/mt_3.webp',
          alt: 'A pixel-art portrait painting of a man in dark clothes',
          width: 23,
          height: 29,
        },
      ],
    },
    links: [{ label: 'Open Museum timer', href: 'https://timer.adamrendo.com' }],
  },
  {
    slug: 'celestial-sounds',
    name: 'Celestial Sounds',
    logo: '/projects/cs/fullicon-centered.webp',
    logoFit: 'cover',
    kicker: 'sleeping aid - Android app',
    tagline:
      'Soothing hand-made soundscapes for falling asleep, featuring a minimal space-themed design. This free app is available on Google Play and has more than 1,000 downloads, boasting 4.5 stars.',
    body: [
      'A minimal collection of space-themed sounds to fall asleep to.',
      'Celestial Sounds is a mobile app designed to be a soothing sleeping aid, with hand-crafted shifting soundscapes that mimic the gentle hum of space.',
      'The app features a simple, intuitive interface with no ads or freemium features. Just open it, choose a soundscape, and let the calming sounds help you drift off to sleep.',
    ],
    image: {
      src: '/projects/cs/cs_card_phone.webp',
      alt: 'Celestial Sounds screen',
    },
    sketch: 'orbits',
    composition: {
      kind: 'stack',
      backdrop: {
        src: '/projects/cs/cs_icon_background.webp',
        width: 1200,
        height: 1200,
      },
      layers: [
        {
          src: '/projects/cs/cs_card_1.webp',
          alt: 'Celestial Sounds soundscape card',
          width: 1200,
          height: 1200,
        },
        {
          src: '/projects/cs/cs_card_2.webp',
          alt: 'Celestial Sounds soundscape card',
          width: 1200,
          height: 1200,
        },
        {
          src: '/projects/cs/cs_card_3.webp',
          alt: 'Celestial Sounds soundscape card',
          width: 1200,
          height: 1200,
        },
      ],
    },
    links: [
      {
        label: 'Play Store',
        href: 'https://play.google.com/store/apps/details?id=com.rgather.celestialsounds.free',
      },
    ],
  },
];
