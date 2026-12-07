import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import NoteText from '@/lib/components/NoteText';
import { ArrowRight } from '@/lib/components/icons';
import { formatNoteDate, noteJitter, noteTone } from '@/content/notes';
import type { Note } from '@/lib/types';
import styles from './Notes.module.css';

/* an upright photo is one board column wide, a landscape one two (about a
   third and two thirds of --col-wide); all of the viewport less gutters once
   the photo stacks under its post-it */
const TALL_SIZES = '(max-width: 760px) calc(100vw - 6rem), 368px';
const WIDE_SIZES = '(max-width: 760px) calc(100vw - 6rem), 784px';

/** each post-it hangs a little crooked and a little lower than its row */
function placement(slug: string): CSSProperties {
  return {
    '--tilt': `${(noteJitter(slug, 1) * 2.6).toFixed(2)}deg`,
    '--drop': `${Math.round((noteJitter(slug, 2) + 1) * 10)}px`,
    '--photo-tilt': `${(noteJitter(slug, 3) * 3).toFixed(2)}deg`,
  } as CSSProperties;
}

/**
 * One note on a board: the post-it, and its photo taped up beside it. Used on
 * /notes and in the home page's notes section, inside an `ol` with the
 * board class. `photo={false}` leaves the photo off (the home page shows the
 * post-its only); `heading` is the title's level on that page.
 */
export default function PostIt({
  note,
  index,
  photo = true,
  heading: Heading = 'h2',
}: {
  note: Note;
  /** position on the board: notes in one row go up one after another */
  index: number;
  photo?: boolean;
  heading?: 'h2' | 'h3';
}) {
  const image = photo ? note.image : undefined;
  const first = note.blocks.find((b) => b.type === 'p');
  const href = `/notes/${note.slug}`;
  const tall = image ? image.height >= image.width : false;
  const photoClass = !image ? '' : tall ? styles.withTall : styles.withWide;
  return (
    <li
      className={`${styles.item} ${photoClass}`}
      style={placement(note.slug)}
      data-reveal
      /* notes that come into view together go up one after another */
      data-reveal-delay={(index % 3) * 110}
    >
      <div className={`${styles.postit} ${styles[noteTone(note.topic)]}`}>
        <Heading className={styles.postitTitle}>
          {note.short ? note.title : <Link href={href}>{note.title}</Link>}
        </Heading>
        {note.short
          ? note.blocks.map(
              (b, i) =>
                b.type === 'p' && (
                  <p key={i} className={styles.text}>
                    <NoteText text={b.text} />
                  </p>
                )
            )
          : first?.type === 'p' && (
              <p className={`${styles.text} ${styles.excerpt}`}>
                <NoteText text={first.text} />
              </p>
            )}
        {/* date bottom left, the link to a long note bottom right */}
        <div className={styles.foot}>
          <time dateTime={note.date}>{formatNoteDate(note.date)}</time>
          {!note.short && (
            <Link href={href} className={styles.more}>
              Read the note
              <ArrowRight />
            </Link>
          )}
        </div>
      </div>
      {image && (
        <span className={styles.photo}>
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes={tall ? TALL_SIZES : WIDE_SIZES}
          />
        </span>
      )}
    </li>
  );
}
