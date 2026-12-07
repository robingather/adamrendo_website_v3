import type { Drawing } from '@/lib/types';

/**
 * Array order is display order: newest year first, and within a year the order
 * here is the order shown. All drawings are square (1:1).
 * Titles/alts are best-guess: rename freely.
 * `year` renders to the right of the caption on /drawings. Empty ones render
 * nothing.
 * An optional `wip` adds a flip button to that tile on /drawings, turning it
 * over to show the work-in-progress shot.
 * `bare: true` marks a piece whose paper has been cut away (transparent .webp,
 * see the `-bare` files); it renders straight on the grid sheet. The original
 * photo stays next to it in public/drawings/.
 */
export const DRAWINGS: Drawing[] = [
  {
    src: '/drawings/flower-bare.webp',
    title: 'Wilt',
    year: '2026',
    alt: 'Two roses and buds on the stem.',
    width: 2000,
    height: 2000,
    bare: true,
    wip: {
      src: '/drawings/flower-wip-bare.webp',
      alt: 'Work in progress: the roses blocked in, before the darks went down.',
      width: 2000,
      height: 2000,
    },
  },
  {
    src: '/drawings/kneel-bare.webp',
    title: 'Marble',
    year: '2026',
    alt: 'A kneeling nude, arms raised over her head, her face out of frame.',
    width: 2000,
    height: 2000,
    bare: true,
  },
  {
    src: '/drawings/moon-bare.webp',
    title: 'Luna',
    year: '2026',
    alt: 'The full moon, its seas and rayed craters shaded in pencil.',
    width: 2000,
    height: 2000,
    bare: true,
  },
  {
    src: '/drawings/angel-bare.webp',
    title: 'Nostalgia',
    year: '2025',
    alt: 'Angel figure, inspired by Canto XXVII.',
    width: 1418,
    height: 1418,
    bare: true,
    wip: {
      src: '/drawings/angel-wip-bare.webp',
      alt: 'Work in progress: the angel half drawn, wings still bare outlines.',
      width: 1418,
      height: 1418,
    },
  },
  {
    src: '/drawings/wind-bare.webp',
    title: 'Breeze',
    year: '2021',
    alt: 'Charcoal portrait, hair blown across a closed-eyed face.',
    width: 1500,
    height: 1500,
    bare: true,
  },
  {
    src: '/drawings/doggo-bare.webp',
    title: 'Good Boy',
    year: '2020',
    alt: 'Pencil drawing of a happy dog looking up.',
    width: 1500,
    height: 1500,
    bare: true,
  },
  {
    src: '/drawings/nature-bare.webp',
    title: 'Nature Scene',
    year: '2020',
    alt: 'A wooded mountain ravine with a stream running through it.',
    width: 1500,
    height: 1500,
    bare: true,
  },

  {
    src: '/drawings/happy-bare.webp',
    title: 'Spirit Animal',
    year: '2024',
    alt: 'A small frog sitting under a spotted mushroom cap.',
    width: 1500,
    height: 1500,
    bare: true,
  },

  {
    src: '/drawings/unfinished-bare.webp',
    title: 'Unfinished',
    year: '2023',
    alt: 'An in-progress portrait: construction lines, only the eyes and mouth resolved.',
    width: 1392,
    height: 1392,
    bare: true,
  },
  {
    src: '/drawings/stern-bare.webp',
    title: 'Stern',
    year: '2023',
    alt: 'Portrait of a young man with hair swept back.',
    width: 1500,
    height: 1500,
    bare: true,
  },
  {
    src: '/drawings/crowd-bare.webp',
    title: 'Gaggle',
    year: '2023',
    alt: 'A sheet of mouth studies.',
    width: 1500,
    height: 1500,
    bare: true,
  },
  {
    src: '/drawings/eyes-bare.webp',
    title: 'Looks',
    year: '2023',
    alt: 'A sheet of six eye studies, each with a different brow and lash line.',
    width: 1500,
    height: 1500,
    bare: true,
  },
  {
    src: '/drawings/down-bare.webp',
    title: 'Reminisce',
    year: '2023',
    alt: 'Portrait of a woman with her head tilted, eyes lowered.',
    width: 2000,
    height: 2000,
    bare: true,
  },
  {
    src: '/drawings/anime-bare.webp',
    title: 'Hopeful',
    year: '2023',
    alt: 'Anime-style portrait of a young woman wearing a beaded choker.',
    width: 2000,
    height: 2000,
    bare: true,
  },
  {
    src: '/drawings/metro-bare.webp',
    title: 'Metro',
    year: '2023',
    alt: 'A woman holding the overhead rail on a moving train, hair drifting.',
    width: 1500,
    height: 1500,
    bare: true,
  },
  {
    src: '/drawings/japan-bare.webp',
    title: 'Rain',
    year: '2023',
    alt: 'A woman under a clear umbrella, kanji sketched on the wall beside her.',
    width: 1500,
    height: 1500,
    bare: true,
  },
  {
    src: '/drawings/hand-bare.webp',
    title: 'Reach',
    year: '2023',
    alt: 'Study of an open hand, fingers spread, shaded from below.',
    width: 2000,
    height: 2000,
    bare: true,
  },
  {
    src: '/drawings/body-bare.webp',
    title: 'Study',
    year: '2023',
    alt: 'Figure study of a torso, drawn like weathered stone.',
    width: 2000,
    height: 2000,
    bare: true,
  },

  {
    src: '/drawings/pensive-bare.webp',
    title: 'Pensive',
    year: '2022',
    alt: 'Portrait of a woman resting her chin on her hand.',
    width: 1197,
    height: 1197,
    bare: true,
  },
  {
    src: '/drawings/salt-bare.webp',
    title: 'Salt',
    year: '2021',
    alt: 'Charcoal profile of a woman, loose and gestural.',
    width: 1409,
    height: 1409,
    bare: true,
  },
  {
    src: '/drawings/pendant-bare.webp',
    title: 'Diamond',
    year: '2021',
    alt: 'Portrait of a woman framed in a diamond of graphite.',
    width: 1500,
    height: 1500,
    bare: true,
  },
  {
    src: '/drawings/skull-bare.webp',
    title: 'Flesh',
    year: '2019',
    alt: 'Anatomical skull study.',
    width: 1500,
    height: 1501,
    bare: true,
  },
  {
    src: '/drawings/monroe-bare.webp',
    title: 'Monroe',
    year: '2019',
    alt: 'Portrait of Marilyn Monroe, a finger to her lips.',
    width: 1500,
    height: 1500,
    bare: true,
  },

  {
    src: '/drawings/aubrey-bare.webp',
    title: 'Hepburn',
    year: '2018',
    alt: 'Stylized portrait of Audrey Hepburn with bold contrast.',
    width: 1314,
    height: 1314,
    bare: true,
  },

  {
    src: '/drawings/stromae-bare.webp',
    title: 'Stromae',
    year: '2017',
    alt: 'Portrait of the musician Stromae.',
    width: 1442,
    height: 1442,
    bare: true,
  },
  {
    src: '/drawings/celeb-bare.webp',
    title: 'Watson',
    year: '2017',
    alt: 'Portrait of a young woman with a ribbon at the collar.',
    width: 1500,
    height: 1500,
    bare: true,
  },
];

/**
 * How /drawings shows the pieces (the home page always uses DRAWINGS as is):
 * - 'paper': the original photos, each a sheet taped to the wall
 * - 'bare': the cut-out transparent files, drawn straight on the grid sheet
 * Switch back by setting this to 'bare'; both sets of files stay in
 * public/drawings/.
 */
export const DRAWINGS_PAGE_STYLE: 'paper' | 'bare' = 'paper';

/** "/drawings/flower-bare.webp" -> "/drawings/flower.webp" (same size) */
const original = (src: string) => src.replace(/-bare(\.webp)$/, '$1');

/** the drawing as its original photo, paper and all */
function onPaper(d: Drawing): Drawing {
  return {
    ...d,
    src: original(d.src),
    bare: false,
    wip: d.wip && { ...d.wip, src: original(d.wip.src) },
  };
}

/** the pieces for /drawings, in the style above */
export const DRAWINGS_PAGE: Drawing[] =
  DRAWINGS_PAGE_STYLE === 'paper' ? DRAWINGS.map(onPaper) : DRAWINGS;

/** on the wall, each sheet hangs a little crooked: a steady tilt in
    [-1.4, 1.4] degrees per piece, from its title */
export function drawingTilt(title: string): number {
  let h = 2166136261;
  for (const c of title) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return Number(((((h >>> 0) % 2001) / 1000 - 1) * 1.4).toFixed(2));
}

/** A drawing's catalogue code, D-01 for the oldest piece up: DRAWINGS is
    newest first, so the last entry is D-01 and a new drawing gets the next
    number. Matched by title, so the /drawings copies (DRAWINGS_PAGE) get the
    same code. Used on /drawings and on the home page hero. */
export function drawingCode(drawing: { title: string }): string {
  const i = DRAWINGS.findIndex((d) => d.title === drawing.title);
  return `D-${String(DRAWINGS.length - i).padStart(2, '0')}`;
}
