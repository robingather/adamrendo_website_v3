import type { CSSProperties, ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { plainText } from '@/lib/seo';
import { ArrowRight } from '@/lib/components/icons';
import { AUTHOR, formatNoteDate, noteJitter, noteTone, TONES } from '@/content/notes';
import type { Note } from '@/lib/types';
import tones from './Notes.module.css';
import styles from './NoteSpread.module.css';

const PHOTO_SIZES = '(max-width: 1100px) 80vw, 288px';

/** a steady tilt per note and per piece, in degrees */
function tilt(slug: string, salt: number, range = 2.4): CSSProperties {
  return { '--turn': `${(noteJitter(slug, salt) * range).toFixed(2)}deg` } as CSSProperties;
}

/** the order a piece lands in after the post-it, for the stagger */
function order(i: number): CSSProperties {
  return { '--i': i } as CSSProperties;
}

function Tag({ children }: { children: ReactNode }) {
  return <span className={styles.tag}>{children}</span>;
}

/** the note's mark, inked on the paper like a drawing's approval stamp:
    the studio, the note's number, the date */
function Stamp({ number, day, style }: { number: number; day: string; style: CSSProperties }) {
  return (
    <div className={styles.stamp} style={style} aria-hidden="true">
      <span className={styles.stampStudio}>Studio Adam Rendo</span>
      <span className={styles.stampCode}>N-{String(number).padStart(2, '0')}</span>
      <span className={styles.stampDate}>{formatNoteDate(day)}</span>
    </div>
  );
}

/** "Why read this", when the note sets it */
function WhyNote({ text }: { text: string }) {
  return (
    <>
      <span className={styles.label}>Why read this</span>
      <p className={styles.noteText}>{plainText(text)}</p>
    </>
  );
}

/** a quote from the note: frontmatter `quote`, else the whole of a short
    one, or how a long one
    starts, as one block (paragraphs joined), cut to fit the square */
function TextNote({ note }: { note: Note }) {
  const paragraphs = note.blocks.flatMap((b) => (b.type === 'p' ? [plainText(b.text)] : []));
  // the quote picked in frontmatter wins
  const shown = note.quote
    ? [plainText(note.quote)]
    : note.short
      ? paragraphs
      : paragraphs.slice(0, 1);
  return (
    <>
      <span className={styles.label}>Quote</span>
      <p className={styles.noteText}>{shown.join(' ')}</p>
    </>
  );
}

/**
 * A note's overview board: a full-window dialog with the note's post-it in
 * the middle (its title, author, reading time, the way in), and round it
 * one or two notes, a highlighted line, its pictures, its category, and a
 * stamp with the note's number and date. `number` counts from the oldest note, 1 up. Opened by NoteSpreads.
 */
export default function NoteSpread({
  note,
  number,
  inCategory,
}: {
  note: Note;
  number: number;
  /** how many notes share this note's category */
  inCategory: number;
}) {
  const tone = noteTone(note.topic);
  const cover = note.previews[0];
  const category = TONES.find((t) => t.tone === tone) ?? TONES[TONES.length - 1];
  const titleId = `spread-${note.slug}-title`;
  /* only a chosen line from the note */
  const highlight = note.highlight;
  const day = note.updated ?? note.date;

  return (
    <dialog
      id={`spread-${note.slug}`}
      className={styles.spread}
      aria-labelledby={titleId}
      data-note-spread={note.slug}
    >
      <button type="button" className={styles.close} data-spread-close>
        Close
      </button>

      <div className={styles.board} data-spread-board>
        <div className={styles.left}>
          {note.why && (
            <aside className={`${styles.note} ${tones.game}`} style={{ ...tilt(note.slug, 4), ...order(1) }}>
              <WhyNote text={note.why} />
            </aside>
          )}
          {/* a picked quote always shows; a short note has no page, so its
              text is always here; a long one shows how it starts only when
              there is no why */}
          {(note.quote || note.short || !note.why) && (
            <aside className={`${styles.note} ${tones.book}`} style={{ ...tilt(note.slug, 12), ...order(1) }}>
              <TextNote note={note} />
            </aside>
          )}
          {highlight && (
            <figure className={styles.highlight} style={{ ...tilt(note.slug, 5), ...order(2) }}>
              <blockquote>
                <p>
                  <mark>{highlight}</mark>
                </p>
              </blockquote>
              <figcaption>
                <Tag>From the note</Tag>
              </figcaption>
            </figure>
          )}
        </div>

        <div className={styles.center}>
          <div className={styles.stampRow}>
            <Stamp number={number} day={day} style={{ ...tilt(note.slug, 7, 6), ...order(4) }} />
          </div>

          <article className={`${styles.card} ${tones[tone]}`} data-spread-card>
            <div className={styles.cardInner}>
              <time className={styles.date} dateTime={day}>
                {formatNoteDate(day)}
              </time>
              {/* the title, as on the board's post-it */}
              <h2 id={titleId} className={styles.hook}>
                {note.title}
              </h2>
              <div className={styles.cardFoot}>
                <span>
                  {AUTHOR} &middot; {note.minutes} min
                </span>
                {!note.short && (
                  <Link href={`/notes/${note.slug}`} className={styles.read}>
                    Read <ArrowRight />
                  </Link>
                )}
              </div>
            </div>
          </article>
        </div>

        <div className={styles.right}>
          {/* one picture only: the cover (the first preview) */}
          {cover && (
            <figure className={styles.photo} style={{ ...tilt(note.slug, 9, 5), ...order(6) }}>
              <Image
                src={cover.src}
                alt={cover.alt}
                width={cover.width}
                height={cover.height}
                sizes={PHOTO_SIZES}
              />
            </figure>
          )}
          {/* the note's category: an index card, its colour as a dot */}
          <aside className={`${styles.category} ${tones[tone]}`} style={{ ...tilt(note.slug, 11), ...order(8) }}>
            <span className={styles.label}>Category</span>
            <p className={styles.categoryName}>
              <span className={styles.categoryDot} aria-hidden="true" />
              {category.label}
            </p>
            <p className={styles.categoryAbout}>{category.about}</p>
            <span className={styles.label}>
              {inCategory} {inCategory === 1 ? 'note' : 'notes'}
            </span>
          </aside>
        </div>
      </div>
    </dialog>
  );
}
