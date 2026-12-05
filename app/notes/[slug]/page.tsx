import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import RevealController from '@/lib/components/RevealController';
import NoteText from '@/lib/components/NoteText';
import { notePages, noteBySlug, formatNoteDate } from '@/content/notes';
import type { NoteBlock } from '@/lib/types';
import styles from '../Notes.module.css';

export const dynamic = 'error';
export const dynamicParams = false;

/* the note column is --col-mid less the panel padding on each side */
const IMAGE_SIZES = '(max-width: 720px) calc(100vw - 4rem), 768px';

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
  const first = note.blocks.find((b) => b.type === 'p');
  return {
    title: note.title,
    description: first?.type === 'p' ? first.text.slice(0, 160) : undefined,
    alternates: { canonical: `/notes/${slug}/` },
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
          <Image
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

  return (
    <article className={styles.wrap}>
      <RevealController />

      <header className={styles.noteHead} data-reveal>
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
        <div className={styles.meta}>
          <time dateTime={note.date}>{formatNoteDate(note.date)}</time>
        </div>
        <h1 className={styles.noteTitle}>{note.title}</h1>
      </header>

      <div className={`${styles.body} panel`} data-reveal>
        {note.image && (
          <figure className={styles.figure}>
            <Image
              src={note.image.src}
              alt={note.image.alt}
              width={note.image.width}
              height={note.image.height}
              sizes={IMAGE_SIZES}
              priority
            />
          </figure>
        )}
        {note.blocks.map((b, i) => (
          <Block key={i} block={b} />
        ))}
      </div>
    </article>
  );
}
