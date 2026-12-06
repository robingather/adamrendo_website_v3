import { PROJECTS } from '@/content/projects';
import { NOW } from '@/content/now';
import { allNotes } from '@/content/notes';
import { DRAWINGS } from '@/content/drawings';
import { SOCIALS } from '@/lib/connect';
import { abs, excerpt, noteLead, SITE, SITE_NAME } from '@/lib/seo';

/* /llms.txt (llmstxt.org): a plain Markdown map of the site for language
   models. Built from the same content as the pages, so it never goes stale.
   Google says it does not read it; other AI tools may. */
export const dynamic = 'force-static';

function line(name: string, url: string, note?: string): string {
  const label = name.replace(/[\\[\]]/g, '\\$&');
  return `- [${label}](${url})${note ? `: ${note}` : ''}`;
}

export function GET() {
  const notes = allNotes();
  const text = [
    `# ${SITE_NAME}`,
    '',
    '> Studio Adam Rendo is a one-person design studio in Europe, run by Adam Rendo. It designs and builds software for humans: useful, beautiful, and made with care. The site also holds short notes on design and process, a monthly Now page, and a few of Adam\'s drawings.',
    '',
    '## Software',
    '',
    ...PROJECTS.map((p) =>
      line(p.name, p.links[p.links.length - 1]?.href ?? SITE, `${p.kicker}. ${p.tagline}`)
    ),
    '',
    '## Pages',
    '',
    line('Home', `${SITE}/`, 'the studio, its software, the latest Now entry and drawings'),
    line('About', abs('/about/'), 'the studio, its works, design tenets, and a short personal history'),
    line('Now', abs('/now/'), `what Adam is doing in ${NOW.label}, updated monthly`),
    line('Then', abs('/then/'), 'the archive of earlier Now entries'),
    line('Notes', abs('/notes/'), 'short notes on films, books, games, music and process'),
    line('Drawings', abs('/drawings/'), `${DRAWINGS.length} graphite and charcoal drawings on paper`),
    line('Contact', abs('/contact/'), 'how to reach Adam and what he is open to'),
    ...(notes.length
      ? [
        '',
        '## Notes',
        '',
        ...notes.map((n) =>
          line(
            n.title,
            n.short ? abs('/notes/') : abs(`/notes/${n.slug}/`),
            `${n.date}. ${excerpt(noteLead(n), 200)}`
          )
        ),
      ]
      : []),
    '',
    '## Elsewhere',
    '',
    ...SOCIALS.map((s) => line(s.label, s.href)),
    line('Notes feed (RSS)', abs('/notes/feed.xml')),
    '',
  ].join('\n');

  return new Response(text, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
