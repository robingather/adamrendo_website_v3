import type { Project } from '@/lib/types';

/**
 * `tagline` is the design's voice (artboard 1a). `body` keeps v1's longer copy
 * from app/HomePageClient.tsx, shown under the tagline. Hrefs are v1's real ones.
 */
export const PROJECTS: Project[] = [
  {
    slug: 'authorlytica',
    name: 'Authorlytica',
    logo: '/projects/al/icon.svg',
    logoFit: 'contain',
    kicker: "Writing tracker - web-app",
    tagline:
      "Authorlytica is a writing tracker that turns daily word counts into streaks, graphs, and more analytics. See what kind of writer you are, cheer on friends, and find the motivation to finish your book. So far over 700 writers have tracked more than 8 million words.",
    body: [
      'This app was made out of a love for another writing event that no longer exists. Authorlytica captures that dynamism of people from all over the world writing their novels word by word, encouraging everyone on the app to just keep writing.',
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
      { label: 'Go to Authorlytica', href: 'https://app.authorlytica.com' },
    ],
  },
  {
    slug: 'museum-timer',
    name: 'Museum timer',
    logo: '/projects/mt/mt_icon.webp',
    logoFit: 'cover',
    kicker: 'focus timer - web app',
    tagline:
      'A pixel-art focus timer set in a museum. The candles represent the amount of time you want to focus for, and burn up over time.',
    body: [
      'It\'s a cozy alternative to a normal pomodoro timer, and features fun weather effects, scenes, and decorations you can obtain as you burn through more and more candlewax.',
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
    links: [{ label: 'Visit the Museum', href: 'https://timer.adamrendo.com' }],
  },
  {
    slug: 'celestial-sounds',
    name: 'Celestial Sounds',
    logo: '/projects/cs/fullicon-centered.webp',
    logoFit: 'cover',
    kicker: 'sleeping aid - Android app',
    tagline:
      'Soothing hand-made soundscapes for falling asleep, featuring a minimal space-themed design. This free app is available on Google Play and has more than 1,000 downloads, boasting 4.8 stars.',
    body: [
      'Each soundscape is inspired by a planet. Explore all the sounds that space has to offer ans sleep among the stars.'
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
        label: 'Explore the Sounds',
        href: 'https://play.google.com/store/apps/details?id=com.rgather.celestialsounds.free',
      },
    ],
  },
];
