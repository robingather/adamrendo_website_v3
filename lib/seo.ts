import { CONNECT, SOCIALS } from '@/lib/connect';
import { PROJECTS } from '@/content/projects';
import { DRAWINGS_PAGE } from '@/content/drawings';
import type { Note } from '@/lib/types';

/** The live origin. Every absolute URL in metadata, feeds and JSON-LD uses it. */
export const SITE = 'https://adamrendo.com';

/** The site's name in search results, link previews and the tab title suffix. */
export const SITE_NAME = 'Studio Adam Rendo';

/* Stable node ids, so every page's JSON-LD can point at the same person and
   studio instead of describing them again. */
export const PERSON_ID = `${SITE}/#person`;
export const ORG_ID = `${SITE}/#studio`;
export const WEBSITE_ID = `${SITE}/#website`;

/** an absolute URL for a site path */
export function abs(path: string): string {
  return new URL(path, SITE).toString();
}

/** Note markdown as plain text: link targets, emphasis marks and spare
    whitespace removed. */
export function plainText(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Plain text cut to at most `max` characters, on a whole word, with an
    ellipsis when it was cut. For meta descriptions. */
export function excerpt(text: string, max = 160): string {
  const plain = plainText(text);
  if (plain.length <= max) return plain;
  const cut = plain.slice(0, max - 1);
  const space = cut.lastIndexOf(' ');
  return `${(space > max / 2 ? cut.slice(0, space) : cut).replace(/[\s.,;:]+$/, '')}…`;
}

/** a note's first paragraph as plain text, or '' */
export function noteLead(note: Note): string {
  const first = note.blocks.find((b) => b.type === 'p');
  return first?.type === 'p' ? plainText(first.text) : '';
}

/** a note's first image: the frontmatter photo, else the first one in its body */
export function noteImage(note: Note): { src: string; alt: string; width: number; height: number } | undefined {
  if (note.image) return note.image;
  const img = note.blocks.find((b) => b.type === 'img');
  return img?.type === 'img' ? img : undefined;
}

/** The site-wide graph: the website, the person and the studio. Rendered once,
    in the root layout. */
export function siteGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: SITE_NAME,
        alternateName: 'Adam Rendo',
        url: `${SITE}/`,
        inLanguage: 'en',
        publisher: { '@id': ORG_ID },
      },
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: 'Adam Rendo',
        url: `${SITE}/about/`,
        image: abs('/identity/pf_real.webp'),
        jobTitle: 'Founder and software designer',
        description:
          'Adam Rendo is the founder of Studio Adam Rendo, a one-person design studio in Europe that designs and builds software for humans.',
        knowsAbout: ['Software design', 'Interface design', 'Product design', 'Web development', 'Drawing'],
        worksFor: { '@id': ORG_ID },
        sameAs: SOCIALS.map((s) => s.href),
      },
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: SITE_NAME,
        description:
          'A one-person design studio in Europe that designs and builds software for humans: useful, beautiful, and made with care.',
        url: `${SITE}/`,
        logo: abs('/identity/apple-touch-icon.png'),
        founder: { '@id': PERSON_ID },
        email: CONNECT.find((c) => c.href.startsWith('mailto:'))?.href.slice('mailto:'.length),
        sameAs: SOCIALS.map((s) => s.href),
      },
    ],
  };
}

/** /about as the person's profile page */
export function aboutGraph() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: abs('/about/'),
    mainEntity: { '@id': PERSON_ID },
    about: { '@id': ORG_ID },
    isPartOf: { '@id': WEBSITE_ID },
  };
}

/** /drawings as a gallery of artworks, in display order */
export function drawingsGraph() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name: 'Drawings by Adam Rendo',
    url: abs('/drawings/'),
    author: { '@id': PERSON_ID },
    isPartOf: { '@id': WEBSITE_ID },
    hasPart: DRAWINGS_PAGE.map((d) => ({
      '@type': 'VisualArtwork',
      name: d.title,
      description: d.alt,
      image: abs(d.src),
      artform: 'Drawing',
      artMedium: 'Graphite or charcoal on paper',
      dateCreated: d.year || undefined,
      creator: { '@id': PERSON_ID },
    })),
  };
}

/** what kind of software each project is, for its SoftwareApplication node */
const APP_KIND: Record<string, { category: string; os: string }> = {
  authorlytica: { category: 'ProductivityApplication', os: 'Web' },
  'museum-timer': { category: 'ProductivityApplication', os: 'Web' },
  'celestial-sounds': { category: 'LifestyleApplication', os: 'Android' },
};

/** the studio's projects, as shown on the home page */
export function projectsGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': PROJECTS.map((p) => ({
      '@type': 'SoftwareApplication',
      name: p.name,
      description: p.tagline,
      url: p.links[p.links.length - 1]?.href,
      image: abs(p.image.src),
      applicationCategory: APP_KIND[p.slug]?.category,
      operatingSystem: APP_KIND[p.slug]?.os,
      author: { '@id': PERSON_ID },
      publisher: { '@id': ORG_ID },
    })),
  };
}
