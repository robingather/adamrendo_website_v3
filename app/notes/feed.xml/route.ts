import { allNotes } from '@/content/notes';
import { abs, excerpt, noteLead, SITE } from '@/lib/seo';
import type { Note, NoteBlock } from '@/lib/types';

/* RSS 2.0 feed of the published notes, written to build/notes/feed.xml by the
   static export. Every note is in it, short ones too: a short note has no page,
   so its link is the board and the feed carries its whole text. */
export const dynamic = 'force-static';

function esc(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** **bold** and *italic* as HTML, on text with no links in it */
function emphasisHtml(text: string): string {
  return esc(text)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

/** note inline markdown as HTML: [text](url), **bold**, *italic*. Links are
    cut out first, so emphasis marks never reach inside an href. */
function inlineHtml(text: string): string {
  const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let out = '';
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    const at = m.index ?? 0;
    out += emphasisHtml(text.slice(last, at));
    out += `<a href="${esc(abs(m[2]))}">${emphasisHtml(m[1])}</a>`;
    last = at + m[0].length;
  }
  return out + emphasisHtml(text.slice(last));
}

function blockHtml(b: NoteBlock): string {
  switch (b.type) {
    case 'p':
      return `<p>${inlineHtml(b.text)}</p>`;
    case 'h':
      return `<h2>${esc(b.text)}</h2>`;
    case 'hr':
      return '<hr/>';
    case 'img':
      return `<figure><img src="${abs(b.src)}" alt="${esc(b.alt)}" width="${b.width}" height="${b.height}"/>${
        b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''
      }</figure>`;
  }
}

function noteHtml(note: Note): string {
  const photo = note.image
    ? `<p><img src="${abs(note.image.src)}" alt="${esc(note.image.alt)}"/></p>`
    : '';
  return photo + note.blocks.map(blockHtml).join('');
}

/** "2026-12-05" -> RFC 822, as RSS wants */
function rfc822(date: string): string {
  return new Date(`${date}T00:00:00Z`).toUTCString();
}

function item(note: Note): string {
  const link = note.short ? `${SITE}/notes/` : abs(`/notes/${note.slug}/`);
  const guid = note.short ? `${SITE}/notes/#${note.slug}` : link;
  return `
    <item>
      <title>${esc(note.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="${note.short ? 'false' : 'true'}">${guid}</guid>
      <pubDate>${rfc822(note.date)}</pubDate>
      ${note.topic ? `<category>${esc(note.topic)}</category>` : ''}
      <description>${esc(excerpt(noteLead(note), 300))}</description>
      <content:encoded><![CDATA[${noteHtml(note).replace(/]]>/g, ']]]]><![CDATA[>')}]]></content:encoded>
    </item>`;
}

export function GET() {
  const notes = allNotes();
  const newest = notes.map((n) => n.updated ?? n.date).sort().pop();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>Notes by Adam Rendo</title>
    <link>${SITE}/notes/</link>
    <atom:link href="${SITE}/notes/feed.xml" rel="self" type="application/rss+xml"/>
    <description>Short notes by Adam Rendo on films, books, music, process and anything else.</description>
    <language>en</language>
    ${newest ? `<lastBuildDate>${rfc822(newest)}</lastBuildDate>` : ''}
    ${notes.map(item).join('')}
  </channel>
</rss>
`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
