import fs from 'fs';
import path from 'path';
import type { Story, StoryBlock } from '@/lib/types';

/**
 * Stories live as markdown files in content/stories/*.md with frontmatter
 * (title, kicker, blurb, order). Read at build time — the site is a static
 * export so this runs once.
 */
const DIR = path.join(process.cwd(), 'content', 'stories');

function parseFrontmatter(raw: string): {
  data: Record<string, string>;
  body: string;
} {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  if (!m) return { data: {}, body: raw };
  const data: Record<string, string> = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line);
    if (kv) data[kv[1]] = kv[2].replace(/^["']|["']$/g, '').trim();
  }
  return { data, body: m[2] };
}

function toBlocks(body: string): StoryBlock[] {
  return body
    .trim()
    .split(/\r?\n\s*\r?\n/)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk): StoryBlock =>
      /^(?:\*\s*){3,}$|^-{3,}$|^_{3,}$|^[✶✦✷*]{1,5}$/.test(chunk)
        ? { type: 'hr' }
        : { type: 'p', text: chunk.replace(/\s*\r?\n\s*/g, ' ') }
    );
}

type Loaded = Story & { order: number };

const loaded: Loaded[] = fs
  .readdirSync(DIR)
  .filter((f) => f.endsWith('.md'))
  .map((file) => {
    const { data, body } = parseFrontmatter(
      fs.readFileSync(path.join(DIR, file), 'utf8')
    );
    return {
      slug: file.replace(/\.md$/, ''),
      title: data.title ?? file,
      kicker: data.kicker ?? 'Fiction',
      blurb: data.blurb ?? '',
      blocks: toBlocks(body),
      order: Number(data.order ?? 999),
    };
  })
  .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));

export const STORIES: Story[] = loaded;

export function storyBySlug(slug: string): Story | undefined {
  return STORIES.find((s) => s.slug === slug);
}
