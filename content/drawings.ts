import type { Drawing } from '@/lib/types';

/**
 * Array order is display order: newest year first, and within a year the order
 * here is the order shown. All drawings are square (1:1).
 * Titles/alts are best-guess: rename freely.
 * `year` renders to the right of the caption on /drawings. Empty ones render
 * nothing.
 * An optional `wip` adds a flip button to that tile on /drawings, turning it
 * over to show the work-in-progress shot.
 */
export const DRAWINGS: Drawing[] = [
  {
    src: '/drawings/flower.webp',
    title: 'Wilt',
    year: '2026',
    alt: 'Two roses and buds on the stem.',
    width: 1300,
    height: 1300,
    wip: {
      src: '/drawings/flower-wip.webp',
      alt: 'Work in progress: the roses blocked in, before the darks went down.',
      width: 2000,
      height: 2000,
    },
  },
  {
    src: '/drawings/angel.webp',
    title: 'Nostalgia',
    year: '2025',
    alt: 'Angel figure, inspired by Canto XXVII.',
    width: 1418,
    height: 1418,
    wip: {
      src: '/drawings/angel-wip.webp',
      alt: 'Work in progress: the angel half drawn, wings still bare outlines.',
      width: 1418,
      height: 1418,
    },
  },
  {
    src: '/drawings/wind.webp',
    title: 'Breeze',
    year: '2021',
    alt: 'Charcoal portrait, hair blown across a closed-eyed face.',
    width: 1500,
    height: 1500,
  },
  {
    src: '/drawings/doggo.webp',
    title: 'Good Boy',
    year: '2020',
    alt: 'Pencil drawing of a happy dog looking up.',
    width: 1500,
    height: 1500,
  },
  {
    src: '/drawings/nature.webp',
    title: 'Nature Scene',
    year: '2020',
    alt: 'A wooded mountain ravine with a stream running through it.',
    width: 1500,
    height: 1500,
  },

  {
    src: '/drawings/happy.webp',
    title: 'Spirit Animal',
    year: '2024',
    alt: 'A small frog sitting under a spotted mushroom cap.',
    width: 1500,
    height: 1500,
  },

  {
    src: '/drawings/unfinished.webp',
    title: 'Unfinished',
    year: '2023',
    alt: 'An in-progress portrait: construction lines, only the eyes and mouth resolved.',
    width: 1392,
    height: 1392,
  },
  {
    src: '/drawings/stern.webp',
    title: 'Stern',
    year: '2023',
    alt: 'Portrait of a young man with hair swept back.',
    width: 1500,
    height: 1500,
  },
  {
    src: '/drawings/crowd.webp',
    title: 'Gaggle',
    year: '2023',
    alt: 'A sheet of mouth studies.',
    width: 1500,
    height: 1500,
  },
  {
    src: '/drawings/eyes.webp',
    title: 'Looks',
    year: '2023',
    alt: 'A sheet of six eye studies, each with a different brow and lash line.',
    width: 1500,
    height: 1500,
  },
  {
    src: '/drawings/down.webp',
    title: 'Reminisce',
    year: '2023',
    alt: 'Portrait of a woman with her head tilted, eyes lowered.',
    width: 2000,
    height: 2000,
  },
  {
    src: '/drawings/anime.webp',
    title: 'Hopeful',
    year: '2023',
    alt: 'Anime-style portrait of a young woman wearing a beaded choker.',
    width: 2000,
    height: 2000,
  },
  {
    src: '/drawings/metro.webp',
    title: 'Metro',
    year: '2023',
    alt: 'A woman holding the overhead rail on a moving train, hair drifting.',
    width: 1500,
    height: 1500,
  },
  {
    src: '/drawings/japan.webp',
    title: 'Rain',
    year: '2023',
    alt: 'A woman under a clear umbrella, kanji sketched on the wall beside her.',
    width: 1500,
    height: 1500,
  },
  {
    src: '/drawings/hand.webp',
    title: 'Reach',
    year: '2023',
    alt: 'Study of an open hand, fingers spread, shaded from below.',
    width: 2000,
    height: 2000,
  },
  {
    src: '/drawings/body.webp',
    title: 'Study',
    year: '2023',
    alt: 'Figure study of a torso, drawn like weathered stone.',
    width: 2000,
    height: 2000,
  },

  {
    src: '/drawings/pensive.webp',
    title: 'Pensive',
    year: '2022',
    alt: 'Portrait of a woman resting her chin on her hand.',
    width: 1197,
    height: 1197,
  },
  {
    src: '/drawings/salt.webp',
    title: 'Salt',
    year: '2021',
    alt: 'Charcoal profile of a woman, loose and gestural.',
    width: 1409,
    height: 1409,
  },
  {
    src: '/drawings/pendant.webp',
    title: 'Diamond',
    year: '2021',
    alt: 'Portrait of a woman framed in a diamond of graphite.',
    width: 1500,
    height: 1500,
  },
  {
    src: '/drawings/skull.webp',
    title: 'Flesh',
    year: '2019',
    alt: 'Anatomical skull study.',
    width: 1500,
    height: 1501,
  },
  {
    src: '/drawings/monroe.webp',
    title: 'Monroe',
    year: '2019',
    alt: 'Portrait of Marilyn Monroe, a finger to her lips.',
    width: 1500,
    height: 1500,
  },

  {
    src: '/drawings/aubrey.webp',
    title: 'Hepburn',
    year: '2018',
    alt: 'Stylized portrait of Audrey Hepburn with bold contrast.',
    width: 1314,
    height: 1314,
  },

  {
    src: '/drawings/stromae.webp',
    title: 'Stromae',
    year: '2017',
    alt: 'Portrait of the musician Stromae.',
    width: 1442,
    height: 1442,
  },
  {
    src: '/drawings/celeb.webp',
    title: 'Watson',
    year: '2017',
    alt: 'Portrait of a young woman with a ribbon at the collar.',
    width: 1500,
    height: 1500,
  },
];
