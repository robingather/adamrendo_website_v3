import type { MetadataRoute } from 'next';
import { ARCHIVE } from '@/content/now';
import { notePages } from '@/content/notes';

const BASE = 'https://adamrendo.com';

export const dynamic = 'error';

/** "202607" -> the first of that month, UTC. */
function periodToDate(period: string): Date {
  const year = Number(period.slice(0, 4));
  const month = Number(period.slice(4, 6));
  return new Date(Date.UTC(year, month - 1, 1));
}

export default function sitemap(): MetadataRoute.Sitemap {
  // static export: this is the build date, which is what "last changed" means
  // for a site with no CMS behind it
  const built = new Date();

  const staticRoutes = [
    '',
    '/now',
    '/about',
    '/contact',
    '/then',
    '/notes',
    '/drawings',
    '/journey',
  ].map(
    (path) => ({
      url: `${BASE}${path}/`,
      lastModified: built,
      changeFrequency: 'monthly' as const,
    })
  );

  const legalRoutes = ['/imprint', '/privacy', '/cookies'].map((path) => ({
    url: `${BASE}${path}/`,
    lastModified: built,
    changeFrequency: 'yearly' as const,
  }));

  // an archived month is frozen once it is written, so it dates from its month
  // rather than from whenever the site was last rebuilt
  const thenRoutes = ARCHIVE.map((e) => ({
    url: `${BASE}/then/${e.period}/`,
    lastModified: periodToDate(e.period),
    changeFrequency: 'yearly' as const,
  }));

  const noteRoutes = notePages().map((n) => ({
    url: `${BASE}/notes/${n.slug}/`,
    lastModified: new Date(`${n.date}T00:00:00Z`),
    changeFrequency: 'yearly' as const,
  }));

  return [...staticRoutes, ...legalRoutes, ...thenRoutes, ...noteRoutes];
}
