import type { JourneyNode } from '@/lib/types';

/**
 * The Studio Adam Rendo roadmap, oldest first. Rendered by /journey as a
 * vertical spine with cards alternating left and right.
 *
 * Dates and version numbers are real (pulled from the Authorlytica changelog
 * and the first commits of the two repos). The prose is a DRAFT written to be
 * rewritten, same posture as /about.
 *
 * Screenshots: every image-bearing node has a commented `media` block above it
 * with the exact shape and intended filename. Drop the `.webp` into
 * `public/journey/`, uncomment the block, fill in real intrinsic width/height,
 * and it works. `scripts/gen-images.mjs` picks up any file under `public/**`
 * automatically. Do NOT point `src` at a file that is not there yet; it 404s
 * through the custom image loader.
 */
export const JOURNEY: JourneyNode[] = [
  {
    kind: 'era',
    id: 'era-prototype',
    label: '2023 · A messy start',
    note: 'The period before anything was released online',
  },
  {
    kind: 'milestone',
    id: 'first-commit',
    date: 'April 2023',
    iso: '2023-04-04',
    title: 'A writing app',
    body: [
      'The first commit of the app that would become Authorlytica was made on the 4th of April, 2023.',
      'It was a rough prototype of an idea I had carried since NaNoWriMo 2019, the year I wrote my first draft.',
    ],
    media: {
      src: '/journey/01.webp',
      alt: 'What Authorlytica looked like in its conception',
      caption: 'What Authorlytica looked like in its conception',
      width: 2559,
      height: 1273,
    },
  },
  {
    kind: 'milestone',
    id: 'first-site',
    date: 'May 2023',
    iso: '2023-05-10',
    title: 'A landing page appears',
    body: [
      'A month later I built a website in front of the app, and followed all the best copywriting and sales advice I could find.',
      'It felt fake, and there was no working product behind it.',
    ],
    media: {
      src: '/journey/landingpage.webp',
      alt: 'The Authorlytica landing page before the redesign',
      caption: 'The Authorlytica landing page before the redesign',
      width: 1468,
      height: 745,
    },
  },
  {
    kind: 'era',
    id: 'era-2024',
    label: '2024 · The dark age',
    note: 'A year with other priorities, and the projects left behind.',
  },
  {
    kind: 'milestone',
    id: 'the-quiet-year',
    date: '2024',
    iso: '2024',
    title: 'A year in the archive',
    body: [
      'For most of 2024 I built nothing of note. Work, study, and life took centre stage, and the projects stayed where I had left them.',
      'This was the last time I\'d let my passion get away from me.',
    ],
  },
  {
    kind: 'era',
    id: 'era-2025',
    label: '2025 · A new beginning',
    note: 'The year Studio Adam Rendo was born.',
  },
  {
    kind: 'milestone',
    id: 'studio-launch',
    date: 'August 2025',
    iso: '2025-08',
    title: 'My own studio',
    body: [
      'I looked back at the times I had genuinely enjoyed my work, and realised that what I wanted was to build apps that are useful and beautiful, on my own terms.',
      'So I set up a studio, and started digging through the old projects to finish the ones I had left behind.',
    ],
    media: {
      src: '/journey/oldarbanner.webp',
      alt: 'Old Studio website banner',
      width: 1451,
      height: 550,
    },
  },
  {
    kind: 'milestone',
    id: 'celestial-sounds',
    date: 'August 2025',
    iso: '2025-08',
    title: 'Celestial Sounds',
    body: [
      'I brought an old Android app back to life: Celestial Sounds, a set of hand-made soundscapes for falling asleep, themed after drifting through space.',
      'It was small, free, and finished, with no ads and no upsell. It was proof to myself that I could finish something and put it online.',
    ],
    media: {
      src: '/journey/cs_card_phone.webp',
      alt: 'Celestial Sounds on a phone',
      width: 1200,
      height: 1000,
    },
  },
  {
    kind: 'release',
    id: 'beta-launch',
    date: 'September 2025',
    iso: '2025-09-05',
    version: '0.1',
    title: 'The first public beta',
    body: [
      'I dusted off the old Authorlytica code, gave it a polish, and released it: the database, authentication, emails, and the basic features of a word tracker.',
    ],
    media: {
      src: '/journey/02.webp',
      alt: 'The Authorlytica 0.1 dashboard',
      width: 2559,
      height: 1268,
    },
  },
  {
    kind: 'stat',
    id: 'ten-writers',
    date: 'November 2025',
    iso: '2025-11',
    value: '10',
    unit: 'verified writers',
    body: [
      'To my surprise, some people actually started signing up to Authorlytica and using the app.',
    ],
  },
  // {
  //   kind: 'release',
  //   id: 'freemium',
  //   date: 'November 2025',
  //   iso: '2025-11-29',
  //   version: '0.8',
  //   title: 'A way to pay for it',
  //   body: [
  //     'After many rapid iterations and core features launching, I set up a way for people to pay for a slight upgrade, which at the time wasn\'t much.',
  //     'I was still focussed on making a great free app to begin with.',
  //   ],
  // },
  {
    kind: 'release',
    id: 'profile-update',
    date: 'December 2025',
    iso: '2025-12-10',
    version: '0.9',
    title: 'The profile update',
    body: [
      'After many rapid iterations, the bigger updates started to centre on a single core feature at a time. This one was a full writer profile dashboard: achievements, personal records, and Authorlytica Rewind, a monthly and yearly recap.',
      'The app stopped being only about the words and started being about the writer.',
    ],
    media: {
      src: '/journey/09.webp',
      alt: 'The Authorlytica 0.9 profile dashboard',
      width: 2559,
      height: 1273,
    },
  },
  {
    kind: 'era',
    id: 'era-growth',
    label: '2026 · Building for writers',
    note: 'Improving Authorlytica every month',
  },
  {
    kind: 'release',
    id: 'social-update',
    date: 'January 2026',
    iso: '2026-01-20',
    version: '0.13',
    title: 'Write with Friends',
    body: [
      'This update brought a key change to Authorlytica: social features. It let writers add each other as friends and cheer each other on.',
    ],
    media: {
      src: '/journey/oldsocial.webp',
      alt: 'The Authorlytica 0.13 social dashboard',
      width: 2559,
      height: 1273,
    },
  },
  {
    kind: 'stat',
    id: 'one-hundred-writers',
    date: 'January 2026',
    iso: '2026-01',
    value: '100',
    unit: 'verified writers',
    body: [
      'One hundred people signed up for Authorlytica.',
    ],
  },
  {
    kind: 'stat',
    id: 'one-million',
    date: 'February 2026',
    iso: '2026-02',
    value: '1,000,000',
    unit: 'words tracked',
    body: [
      'We hit the big 1 million (outliers removed) words tracked with Authorlytica.',
    ],
  },
  {
    kind: 'release',
    id: 'style-overhaul',
    date: 'April 2026',
    iso: '2026-04-14',
    version: '0.15',
    title: 'The full style overhaul',
    body: [
      'The biggest update yet: a complete visual overhaul of the core look of Authorlytica, bringing it from a 2023 hobby project into the modern style trends of 2026. A refresh that holds up on big screens, small screens, and mobile.',
    ],
    // TODO screenshot: drop the file at public/journey/style-overhaul.webp
    media: {
      src: '/journey/15.webp',
      alt: 'Authorlytica after the 0.15 style overhaul',
      caption: 'Authorlytica after the 0.15 style overhaul',
      width: 2558,
      height: 1321,
    },
  },
  {
    kind: 'release',
    id: 'social-again',
    date: 'June 2026',
    iso: '2026-06-17',
    version: '0.16',
    title: 'Social Overhaul',
    body: [
      'The social features and cards got a complete overhaul, moving them from an unstable gimmick to a core part of the app. Session stats went out to friends through activities and leaderboards.',
      'It opened up a lot more ways to be social inside Authorlytica.',
    ],
  },
  {
    kind: 'release',
    id: 'planner-insights',
    date: 'July 2026',
    iso: '2026-07-09',
    version: '0.17',
    title: 'A Premium Offer',
    body: [
      'Until this point, Authorlytica had been effectively free, with a premium offer that only added a few themes. This update gave premium users real value for their subscription: a dynamic planner and a completely new insights dashboard.',
    ],
    // TODO screenshot: drop the file at public/journey/planner-insights.webp
    media: {
      src: '/journey/insights.webp',
      alt: 'The Authorlytica 0.17 Insights dashboard',
      width: 2553,
      height: 1336,
    },
  },
  {
    kind: 'milestone',
    id: 'this-site',
    date: 'September 2026',
    iso: '2026-09',
    title: 'Studio Website 2.0',
    body: [
      'I rebuilt the studio website from scratch to match the identity I had been shaping across this whole journey.',
      'It holds the work under one roof: projects, drawings, a monthly logbook, and this roadmap.',
    ],
    media: {
      src: '/journey/website-v2.webp',
      alt: 'The home page of Studio Website 2.0',
      caption: 'The home page of Studio Website 2.0',
      width: 2560,
      height: 1440,
    },
  },
  {
    kind: 'release',
    id: 'writer-houses',
    date: 'September 2026',
    iso: '2026-09-05',
    version: '0.18',
    title: 'Writer Houses',
    body: [
      'Who doesn\'t like a good personality test? I certainly know my 16personalities, enneagram, and HP house. Now you can know your Writer House as well.',
      'Your quiz answers are compared against your real data, so the app can tell you where your self-image and your habits disagree.'
    ],
    media: {
      src: '/journey/houses.webp',
      alt: 'The Writer Houses panel in Authorlytica',
      width: 1351,
      height: 267,
    },
  },
  {
    kind: 'release',
    id: 'redesign-again',
    date: 'November 2026',
    iso: '2026-11',
    version: '0.20',
    title: 'Redesigned, again',
    body: [
      'Seven months after the style overhaul, Authorlytica got a new look once more: a calmer home screen, a set of new themes, and a profile page you can decorate.',
    ],
    media: {
      src: '/journey/redesign-020.webp',
      alt: 'The Authorlytica 0.20 home screen in the default light theme',
      caption: 'The Authorlytica 0.20 home screen in the default light theme',
      width: 1920,
      height: 1080,
    },
  },
  {
    kind: 'milestone',
    id: 'site-overhaul',
    date: 'December 2026',
    iso: '2026-12',
    title: 'The studio website, overhauled again',
    body: [
      'Three months after 2.0, I rebuilt the studio website once more, this time as a drafting table: graph paper, pencil drawings, and project sheets that unfold like blueprints.',
    ],
  },
  {
    kind: 'milestone',
    date: 'Beyond',
    id: 'whats-next',
    title: "What's next",
    body: [
      'Authorlytica keeps improving and growing every month. It has become more than a project to finish. It\'s my main focus.',
      'Let\'s get the world to finish their books.',
    ],
  },
];
