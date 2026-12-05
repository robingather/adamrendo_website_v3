/** A run of text inside a Now/Then bullet, optionally a link. */
export type NowSegment = string | { text: string; href: string };

/** One bullet: an ordered list of segments, concatenated at render time. */
export type NowItem = NowSegment[];

export interface NowFigure {
  src: string;
  /** a cut-out (transparent around the figure): drawn on ruled lines */
  cut?: boolean;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface NowEntry {
  /** strict YYYYMM, e.g. "202608" */
  period: string;
  /** human label, e.g. "August 2026" */
  label: string;
  items: NowItem[];
  /** omitted on a month that has no picture yet (a draft entry) */
  figure?: NowFigure;
  /** the month's main artist, film and book, as plain names. Not shown on
   *  /now itself: the About page reads the newest month that sets each one
   *  (currentMain in content/now.ts), so it stays current without edits. */
  mainArtist?: string;
  mainMovie?: string;
  mainBook?: string;
}

/** An earlier stage of the same piece, shown on the back of the tile. */
export interface DrawingWip {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Drawing {
  src: string;
  title: string;
  /** year the piece was made, e.g. "2023". Rendered right of the title; omit to hide. */
  year?: string;
  alt: string;
  /** every drawing is square */
  width: number;
  height: number;
  /** present only when a work-in-progress shot exists: adds the flip button */
  wip?: DrawingWip;
  /** the paper is cut away (transparent .webp): drawn straight on the grid
   *  sheet, with no plate frame, mat or blueprint tint */
  bare?: boolean;
}

/** One image in a project card's media composition. */
export interface CompositionLayer {
  src: string;
  alt: string;
  /** intrinsic pixels — next/image needs them under images.unoptimized */
  width: number;
  height: number;
}

/**
 * The overlapping-image treatment shown in place of the old single-screenshot
 * panel. `stack` fans a few cards over a backdrop; `scatter` drops loose,
 * slightly rotated cards like photos on a desk. Per-layer geometry lives in
 * ProjectCard.module.css, keyed off child order. `relics` sets a few small
 * pixel-art sprites loose on the panel, scaled up with crisp edges.
 */
export interface ProjectComposition {
  kind: 'stack' | 'scatter' | 'relics';
  /** painted first, sits behind every layer; `stack` only */
  backdrop?: { src: string; width: number; height: number };
  layers: CompositionLayer[];
}

/** the pen sketches ProjectSketch can draw */
export type SketchKind = 'nib' | 'candelabra' | 'orbits';

export interface Project {
  slug: string;
  name: string;
  logo: string;
  logoFit: 'contain' | 'cover';
  kicker: string;
  /** short line, design voice — shown on the home card */
  tagline: string;
  /** longer description carried from v1, kept for future use */
  body: string[];
  image: { src: string; alt: string };
  /** overlapping-image media block; falls back to `image` when absent */
  composition?: ProjectComposition;
  /** the pen sketch drawn on the project's blueprint sheet (ProjectSketch);
      takes the place of `composition` */
  sketch?: SketchKind;
  links: { label: string; href: string }[];
}

/** A screenshot or photo attached to a journey node. */
export interface JourneyMedia {
  src: string;
  alt: string;
  caption?: string;
  /** intrinsic pixels — next/image needs them under the custom loader */
  width: number;
  height: number;
}

/**
 * One beat in the /journey roadmap, read oldest-first, top to bottom.
 * `id` is a stable kebab slug: it is the React key and the element `id`, so
 * every node is deep-linkable (`/journey/#beta-launch`).
 */
export type JourneyNode =
  /** the default beat: date, title, prose, optionally a picture */
  | {
      kind: 'milestone';
      id: string;
      /** short display date, e.g. "April 2023"; omit on an undated closer */
      date?: string;
      /** machine date for <time datetime>, YYYY-MM or YYYY-MM-DD */
      iso?: string;
      title: string;
      body: string[];
      media?: JourneyMedia;
    }
  /** same as a milestone, plus a mono version chip */
  | {
      kind: 'release';
      id: string;
      date: string;
      iso: string;
      /** e.g. "0.18" — the view adds the "Beta" prefix */
      version: string;
      title: string;
      body: string[];
      media?: JourneyMedia;
    }
  /** a number-forward beat: one big figure, one line under it */
  | {
      kind: 'stat';
      id: string;
      date?: string;
      iso?: string;
      /** e.g. "4M" */
      value: string;
      /** e.g. "words tracked" */
      unit: string;
      body: string[];
    }
  /** a full-width band that breaks the spine between chapters */
  | { kind: 'era'; id: string; label: string; note?: string };

export type StoryBlock = { type: 'p'; text: string } | { type: 'hr' };

export interface Story {
  slug: string;
  title: string;
  kicker: string;
  blurb: string;
  /** body parsed from the markdown file: paragraphs and scene breaks */
  blocks: StoryBlock[];
}

/** one block of a note's body, parsed from its markdown file */
export type NoteBlock =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'hr' }
  | {
      type: 'img';
      src: string;
      alt: string;
      caption?: string;
      width: number;
      height: number;
    };

export interface Note {
  slug: string;
  title: string;
  /** "YYYY-MM-DD" */
  date: string;
  /** what it is about, free text: "Film", "Book", "Process", ... */
  topic?: string;
  /** a photo taped onto the post-it (and shown at the top of the note page) */
  image?: { src: string; alt: string; width: number; height: number };
  /** shown whole on its post-it, with no page of its own; a long note shows
      an excerpt and links to its page */
  short: boolean;
  draft: boolean;
  blocks: NoteBlock[];
}
