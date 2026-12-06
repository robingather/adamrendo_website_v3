import type { MetadataRoute } from 'next';
import { ARCHIVE, NOW } from '@/content/now';
import { allNotes, notePages } from '@/content/notes';
import { SITE } from '@/lib/seo';

export const dynamic = 'error';

/** "202607" -> the first of that month, UTC. */
function periodToDate(period: string): Date {
  const year = Number(period.slice(0, 4));
  const month = Number(period.slice(4, 6));
  return new Date(Date.UTC(year, month - 1, 1));
}

function day(date: string): Date {
  return new Date(`${date}T00:00:00Z`);
}

/* lastModified is set only where the content carries a real date. Google
   ignores lastmod on a site where it is always "now", so a page with no known
   date (About, Contact, Drawings, the legal pages) leaves it out rather than
   reporting the build time. */
export default function sitemap(): MetadataRoute.Sitemap {
  const notes = allNotes();
  const nowDate = periodToDate(NOW.period);
  const noteDates = notes.map((n) => n.updated ?? n.date).sort();
  const newestNote = noteDates.length ? day(noteDates[noteDates.length - 1]) : undefined;
  const homeDate =
    newestNote && newestNote > nowDate ? newestNote : nowDate;

  const page = (path: string, lastModified?: Date) => ({
    url: `${SITE}${path}/`,
    ...(lastModified ? { lastModified } : {}),
  });

  const staticRoutes = [
    page('', homeDate),
    page('/now', nowDate),
    page('/then', nowDate),
    page('/notes', newestNote),
    page('/drawings'),
    page('/about'),
    page('/contact'),
    page('/imprint'),
    page('/privacy'),
    page('/cookies'),
  ];

  // an archived month is frozen once it is written, so it dates from its month
  const thenRoutes = ARCHIVE.map((e) => page(`/then/${e.period}`, periodToDate(e.period)));

  const noteRoutes = notePages().map((n) => page(`/notes/${n.slug}`, day(n.updated ?? n.date)));

  return [...staticRoutes, ...thenRoutes, ...noteRoutes];
}
