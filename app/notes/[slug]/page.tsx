import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import RevealController from '@/lib/components/RevealController';
import NoteText from '@/lib/components/NoteText';
import ImageZoom from '@/lib/components/ImageZoom';
import JsonLd from '@/lib/components/JsonLd';
import { allNotes, notePages, noteBySlug, formatNoteDate, noteTone } from '@/content/notes';
import { abs, excerpt, noteImage, noteLead, ORG_ID, PERSON_ID, SITE_NAME, WEBSITE_ID } from '@/lib/seo';
import type { Note, NoteBlock } from '@/lib/types';
import styles from '../Notes.module.css';

export const dynamic = 'error';
export const dynamicParams = false;

/* the note column is --col-mid less the panel padding on each side */
const IMAGE_SIZES = '(max-width: 720px) calc(100vw - 4rem), 768px';

/** A note's number, 1 for the oldest note. Counted from the oldest, so a
    note keeps its number when a newer one is added. */
function noteNumber(note: Note): number {
  const all = allNotes();
  return all.length - all.findIndex((x) => x.slug === note.slug);
}

/** reading time at about 230 words a minute, never less than one */
function readingMinutes(note: Note): number {
  const words = note.blocks
    .map((b) => (b.type === 'p' || b.type === 'h' ? b.text : ''))
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

export function generateStaticParams() {
  // static export rejects an empty list, so a placeholder keeps the build
  // green until the first note exists (it 404s through notFound below)
  const pages = notePages();
  return pages.length > 0
    ? pages.map((n) => ({ slug: n.slug }))
    : [{ slug: '_none' }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const note = noteBySlug(slug);
  if (!note) return { title: 'Notes' };
  const lead = noteLead(note);
  const description = lead ? excerpt(lead) : undefined;
  const image = noteImage(note);
  return {
    title: note.title,
    description,
    alternates: { canonical: `/notes/${slug}/` },
    /* openGraph replaces the layout's whole object, so siteName and the
       fallback banner are repeated here */
    openGraph: {
      type: 'article',
      siteName: SITE_NAME,
      locale: 'en_US',
      title: note.title,
      description,
      url: `/notes/${slug}/`,
      publishedTime: note.date,
      modifiedTime: note.updated ?? note.date,
      authors: ['Adam Rendo'],
      images: image
        ? [{ url: image.src, width: image.width, height: image.height, alt: image.alt }]
        : [{ url: '/identity/banner_mini.webp', width: 1200, height: 630, alt: 'Adam Rendo branding image' }],
    },
    twitter: {
      card: 'summary_large_image',
      images: [image ? image.src : '/identity/banner_mini.webp'],
    },
  };
}

/** BlogPosting and breadcrumb trail for one note */
function noteGraph(note: Note) {
  const url = abs(`/notes/${note.slug}/`);
  const image = noteImage(note);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#post`,
        headline: note.title,
        description: excerpt(noteLead(note)) || undefined,
        url,
        mainEntityOfPage: url,
        datePublished: note.date,
        dateModified: note.updated ?? note.date,
        inLanguage: 'en',
        about: note.topic,
        image: image ? abs(image.src) : undefined,
        author: { '@id': PERSON_ID },
        publisher: { '@id': ORG_ID },
        isPartOf: { '@id': WEBSITE_ID },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: abs('/') },
          { '@type': 'ListItem', position: 2, name: 'Notes', item: abs('/notes/') },
          { '@type': 'ListItem', position: 3, name: note.title, item: url },
        ],
      },
    ],
  };
}

function Block({ block }: { block: NoteBlock }) {
  switch (block.type) {
    case 'p':
      return (
        <p>
          <NoteText text={block.text} />
        </p>
      );
    case 'h':
      return <h2>{block.text}</h2>;
    case 'hr':
      return <hr />;
    case 'img':
      return (
        <figure className={styles.figure}>
          <ImageZoom
            src={block.src}
            alt={block.alt}
            width={block.width}
            height={block.height}
            sizes={IMAGE_SIZES}
          />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );
  }
}

export default async function NotePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = noteBySlug(slug);
  if (!note) notFound();

  // the first paragraph is the lede: it goes in the header, above the image
  const [first, ...rest] = note.blocks;
  const lede = first?.type === 'p' ? first : undefined;
  const blocks = lede ? rest : note.blocks;
  const minutes = readingMinutes(note);

  return (
    <article className={`${styles.wrap} ${styles.doc}`}>
      <RevealController />
      <JsonLd data={noteGraph(note)} />

      <nav className={styles.crumbs} aria-label="Breadcrumb">
        <ol>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/notes">Notes</Link>
          </li>
        </ol>
      </nav>

      <div className={`${styles.sheet} panel`} data-reveal>
        <dl className={styles.titleBlock}>
          <div>
            <dt>Note</dt>
            <dd className={styles.code}>N-{String(noteNumber(note)).padStart(2, '0')}</dd>
          </div>
          <div>
            <dt>Topic</dt>
            <dd>
              <span
                className={`${styles.swatch} ${styles[noteTone(note.topic)]}`}
                aria-hidden="true"
              />
              {note.topic ?? 'Note'}
            </dd>
          </div>
          <div>
            <dt>{note.updated ? 'Updated' : 'Written'}</dt>
            <dd>
              <time dateTime={note.updated ?? note.date}>
                {formatNoteDate(note.updated ?? note.date)}
              </time>
            </dd>
          </div>
          <div>
            <dt>Reading</dt>
            <dd>{minutes} min</dd>
          </div>
        </dl>

        <header className={styles.noteHead}>
          <h1 className={styles.noteTitle}>{note.title}</h1>
          {lede && (
            <p className={styles.lede}>
              <NoteText text={lede.text} />
            </p>
          )}
        </header>

        <div className={styles.body}>
          {note.image && (
            <figure className={styles.figure}>
              <ImageZoom
                src={note.image.src}
                alt={note.image.alt}
                width={note.image.width}
                height={note.image.height}
                sizes={IMAGE_SIZES}
                priority
              />
              {note.image.caption && <figcaption>{note.image.caption}</figcaption>}
            </figure>
          )}
          {blocks.map((b, i) => (
            <Block key={i} block={b} />
          ))}
        </div>
      </div>
    </article>
  );
}
