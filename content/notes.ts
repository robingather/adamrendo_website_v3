import fs from 'fs';
import path from 'path';
import type { Note, NoteBlock } from '@/lib/types';

/**
 * Notes live as markdown files in content/notes/*.md, read at build time.
 * See content/notes/_template.md for the format. A file whose name starts
 * with "_" is skipped. `draft: true` shows in `npm run dev` only.
 */
const DIR = path.join(process.cwd(), 'content', 'notes');
const PUBLIC = path.join(process.cwd(), 'public');

/* A note that fits on a square post-it is shown whole on its overview board
   and gets no page of its own: no images or headings, and at most SHORT_CHARS
   of visible text, where each paragraph after the first costs PARAGRAPH_COST
   more (its blank line and its short last line). First measured on the
   368px post-it; the overview's 312px note column takes it too, growing
   taller. Anything longer gets a page, and its
   overview links to it with "Read the note". */
const SHORT_CHARS = 300;
const PARAGRAPH_COST = 45;
const SHORT_PARAGRAPHS = 3;

/** the text a reader sees: link targets and emphasis marks left out */
function visibleLength(text: string): number {
  return text.replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1').replace(/\*/g, '').length;
}

function parseFrontmatter(raw: string): {
  data: Record<string, string>;
  body: string;
} {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  if (!m) return { data: {}, body: raw };
  const data: Record<string, string> = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line);
    // strip a matched pair of quotes only, so a quotation inside a value
    // (`highlight: "Less," he said.`) keeps its own marks
    if (kv) data[kv[1]] = kv[2].trim().replace(/^(["'])(.*)\1$/, '$2').trim();
  }
  return { data, body: m[2] };
}

/** Width and height from a WebP header (lossy, lossless or extended). */
function webpSize(file: string): { width: number; height: number } {
  const b = fs.readFileSync(file);
  if (b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WEBP') {
    throw new Error(`Not a WebP file: ${file}`);
  }
  const chunk = b.toString('ascii', 12, 16);
  if (chunk === 'VP8 ') {
    return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
  }
  if (chunk === 'VP8L') {
    const bits = b.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  if (chunk === 'VP8X') {
    return { width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1 };
  }
  throw new Error(`Unknown WebP chunk ${chunk}: ${file}`);
}

/** the `image` frontmatter: a WebP under public/ */
function frontImage(data: Record<string, string>, slug: string): Note['image'] {
  const src = data.image;
  if (!src) return undefined;
  if (!src.startsWith('/') || !src.endsWith('.webp')) {
    throw new Error(`Note "${slug}": image must be a .webp under public/, got ${src}`);
  }
  return {
    src,
    alt: data.image_alt ?? '',
    caption: data.image_caption || undefined,
    ...webpSize(path.join(PUBLIC, src)),
  };
}

/** `![alt](/notes/x.webp "caption")` on a line of its own */
function imageBlock(chunk: string, slug: string): NoteBlock | null {
  const m = /^!\[([^\]]*)\]\((\S+?)(?:\s+"([^"]*)")?\)$/.exec(chunk);
  if (!m) return null;
  const [, alt, src, caption] = m;
  if (!src.startsWith('/') || !src.endsWith('.webp')) {
    throw new Error(`Note "${slug}": image must be a .webp under public/, got ${src}`);
  }
  return { type: 'img', src, alt, caption, ...webpSize(path.join(PUBLIC, src)) };
}

function toBlock(chunk: string, slug: string): NoteBlock {
  if (/^(?:\*\s*){3,}$|^-{3,}$|^_{3,}$/.test(chunk)) return { type: 'hr' };
  const h = /^#{1,3}\s+(.+)$/.exec(chunk);
  if (h) return { type: 'h', text: h[1].trim() };
  return imageBlock(chunk, slug) ?? { type: 'p', text: chunk.replace(/\s*\r?\n\s*/g, ' ') };
}

function isShort(blocks: NoteBlock[]): boolean {
  const chars = blocks.reduce(
    (n, b, i) => n + (b.type === 'p' ? visibleLength(b.text) : 0) + (i > 0 ? PARAGRAPH_COST : 0),
    0
  );
  return (
    blocks.every((b) => b.type === 'p') &&
    blocks.length <= SHORT_PARAGRAPHS &&
    chars <= SHORT_CHARS
  );
}

/** the text a reader sees, for counting words and picking a sentence */
function plain(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1')
    .replace(/\*/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** reading time at about 230 words a minute, never less than one */
function readingMinutes(blocks: NoteBlock[]): number {
  const words = blocks
    .map((b) => (b.type === 'p' || b.type === 'h' ? plain(b.text) : ''))
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

/** the cover photo, then the body's images, at most two, no repeats */
function previewsOf(image: Note['image'], blocks: NoteBlock[]): Note['previews'] {
  const all = [
    ...(image ? [image] : []),
    ...blocks.flatMap((b) => (b.type === 'img' ? [b] : [])),
  ];
  const seen = new Set<string>();
  return all
    .filter((p) => !seen.has(p.src) && seen.add(p.src))
    .slice(0, 2)
    .map(({ src, alt, width, height }) => ({ src, alt, width, height }));
}

function load(file: string): Note {
  const slug = file.replace(/\.md$/, '');
  const { data, body } = parseFrontmatter(fs.readFileSync(path.join(DIR, file), 'utf8'));
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date ?? '')) {
    throw new Error(`Note "${slug}": date must be YYYY-MM-DD`);
  }
  if (data.updated && !/^\d{4}-\d{2}-\d{2}$/.test(data.updated)) {
    throw new Error(`Note "${slug}": updated must be YYYY-MM-DD`);
  }
  if (data.updated && data.updated < data.date) {
    throw new Error(`Note "${slug}": updated (${data.updated}) is before date (${data.date})`);
  }
  const blocks = body
    .trim()
    .split(/\r?\n\s*\r?\n/)
    .map((c) => c.trim())
    .filter(Boolean)
    .map((c) => toBlock(c, slug));
  const image = frontImage(data, slug);
  return {
    slug,
    title: data.title ?? slug,
    date: data.date,
    updated: data.updated || undefined,
    topic: data.topic || undefined,
    image,
    why: data.why || undefined,
    quote: data.quote || undefined,
    highlight: data.highlight || undefined,
    minutes: readingMinutes(blocks),
    previews: previewsOf(image, blocks),
    short: isShort(blocks),
    draft: data.draft === 'true',
    blocks,
  };
}

/* drafts show in `npm run dev`; NOTES_DRAFTS=1 also shows them in a build, for
   previewing a production build locally (never set it for a deploy) */
const showDrafts =
  process.env.NODE_ENV !== 'production' || process.env.NOTES_DRAFTS === '1';

/**
 * Every note, newest first, for the board. Read from disk on each call, not
 * once at import: `npm run dev` keeps this module loaded, and a note file
 * added or edited while it runs would otherwise not show until a restart.
 * In a build it runs a few times over a handful of small files.
 */
export function allNotes(): Note[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .map(load)
    .filter((n) => showDrafts || !n.draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

/** the notes that have a page of their own */
export function notePages(): Note[] {
  return allNotes().filter((n) => !n.short);
}

export function noteBySlug(slug: string): Note | undefined {
  return notePages().find((n) => n.slug === slug);
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/** the author of every note, named on the post-its and the overview */
export const AUTHOR = 'Adam Rendo';

/** "2026-12-05" -> "5 December 2026" */
export function formatNoteDate(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/** a note's paper colour, picked by its topic */
export type NoteTone = 'book' | 'film' | 'game' | 'music' | 'process' | 'other';

/* the key shown above the notes, in this order; "other" catches any topic not
   listed here. `about` is the category card on a note's overview board. */
export const TONES: { tone: NoteTone; label: string; topics: string[]; about: string }[] = [
  {
    tone: 'book',
    label: 'Books',
    topics: ['book', 'books', 'essay', 'reading'],
    about: 'Books and essays I read, and the ideas that stayed with me.',
  },
  {
    tone: 'film',
    label: 'Film and TV',
    topics: ['film', 'movie', 'tv', 'series', 'show'],
    about: 'Films and series I watched, and what they did well.',
  },
  {
    tone: 'game',
    label: 'Games',
    topics: ['game', 'games'],
    about: 'Games I played, and what I took from their design.',
  },
  {
    tone: 'music',
    label: 'Music',
    topics: ['music', 'album', 'song'],
    about: 'Albums and songs I have on repeat.',
  },
  {
    tone: 'process',
    label: 'Process',
    topics: ['process', 'design', 'making'],
    about: 'How I make things: releases, redesigns, and what I learned on the way.',
  },
  {
    tone: 'other',
    label: 'Anything else',
    topics: [],
    about: 'Whatever else is on my mind.',
  },
];

export function noteTone(topic: string | undefined): NoteTone {
  const t = (topic ?? '').toLowerCase();
  return TONES.find((x) => x.topics.includes(t))?.tone ?? 'other';
}

/** a steady pseudo-random number in [-1, 1] per note, so each post-it keeps
    its own tilt from build to build */
export function noteJitter(slug: string, salt: number): number {
  let h = 2166136261 ^ salt;
  for (const c of slug) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return ((h >>> 0) % 2001) / 1000 - 1;
}
