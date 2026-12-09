import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AUTHOR, formatNoteDate, noteJitter, noteTone } from '@/content/notes';
import type { Note } from '@/lib/types';
import styles from './Notes.module.css';

/* a preview behind the post-it is about four fifths of it */
const PREVIEW_SIZES = '(max-width: 760px) 80vw, 300px';

/** each post-it hangs a little crooked and a little lower than its row */
function placement(slug: string): CSSProperties {
  return {
    '--tilt': `${(noteJitter(slug, 1) * 2.6).toFixed(2)}deg`,
    '--drop': `${Math.round((noteJitter(slug, 2) + 1) * 10)}px`,
    '--back-tilt': `${(noteJitter(slug, 3) * 3 - 4).toFixed(2)}deg`,
  } as CSSProperties;
}

/** what is in the note, peeking out behind its post-it: its pictures, or a
    ruled sheet when it has none */
function Behind({ note }: { note: Note }) {
  if (note.previews.length === 0) {
    return <span className={`${styles.behind} ${styles.ruled}`} aria-hidden="true" />;
  }
  return (
    <>
      {note.previews.map((p, i) => (
        <span key={p.src} className={`${styles.behind} ${i === 1 ? styles.behind1 : ''}`} aria-hidden="true">
          <Image src={p.src} alt="" width={p.width} height={p.height} sizes={PREVIEW_SIZES} />
        </span>
      ))}
    </>
  );
}

/**
 * One note on a board: a post-it like the overview's card (date, title, author and reading time), and what is in the note peeking out behind it. A click opens
 * the note's overview board (NoteSpreads, on /notes); the link goes to
 * /notes/#slug, so from the home page it opens there too. Used on /notes and
 * in the home page's notes section, inside an `ol` with the board class;
 * `heading` is the title's level on that page.
 */
export default function PostIt({
  note,
  index,
  heading: Heading = 'h2',
}: {
  note: Note;
  /** position on the board: notes in one row go up one after another */
  index: number;
  heading?: 'h2' | 'h3';
}) {
  return (
    <li
      className={styles.item}
      style={placement(note.slug)}
      data-reveal
      /* notes that come into view together go up one after another */
      data-reveal-delay={(index % 3) * 110}
      /* drafts only reach the page in dev; DraftToggle can hide them */
      data-draft={note.draft ? '' : undefined}
    >
      <Link className={styles.card} href={`/notes/#${note.slug}`} data-note-open={note.slug}>
        <Behind note={note} />
        <div className={`${styles.postit} ${styles[noteTone(note.topic)]}`} data-note-face>
          <time className={styles.date} dateTime={note.updated ?? note.date}>
            {formatNoteDate(note.updated ?? note.date)}
          </time>
          <Heading className={styles.hook}>{note.title}</Heading>
          <span className={styles.foot}>
            {AUTHOR} &middot; {note.minutes} min
          </span>
        </div>
      </Link>
    </li>
  );
}
