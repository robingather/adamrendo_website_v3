import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import RevealController from '@/lib/components/RevealController';
import { allNotes, TONES, noteTone } from '@/content/notes';
import PostIt from './PostIt';
import NoteSpread from './NoteSpread';
import NoteSpreads from './NoteSpreads';
import DraftToggle from './DraftToggle';
import styles from './Notes.module.css';

export const dynamic = 'error';

export const metadata: Metadata = {
  title: 'Notes',
  description:
    'Short notes by Adam Rendo on films, books, music, process and anything else.',
  alternates: { canonical: '/notes/' },
};

/* Loose strips of tape left on the board, in the margins either side of it,
   like the pencil shavings on the home page. `x` is the distance in from the
   page edge, `y` from the top of the page column; purely decorative. */
const LOOSE_TAPE: { side: 'left' | 'right'; x: number; y: number; w: number; turn: number }[] = [
  { side: 'left', x: 44, y: 180, w: 92, turn: -32 },
  { side: 'right', x: 52, y: 300, w: 112, turn: 22 },
  { side: 'left', x: 70, y: 760, w: 60, turn: 9 },
  { side: 'right', x: 36, y: 1040, w: 74, turn: -12 },
  { side: 'left', x: 30, y: 1420, w: 118, turn: 74 },
];

function LooseTape() {
  return (
    <>
      {LOOSE_TAPE.map((t, i) => (
        <span
          key={i}
          className={`${styles.looseTape} ${styles[t.side]}`}
          style={
            {
              '--x': `${t.x}px`,
              top: `${t.y}px`,
              width: `${t.w}px`,
              '--turn': `${t.turn}deg`,
            } as CSSProperties
          }
          aria-hidden="true"
        />
      ))}
    </>
  );
}

export default function NotesPage() {
  const NOTES = allNotes();
  const used = new Set(NOTES.map((n) => noteTone(n.topic)));
  const key = TONES.filter((t) => used.has(t.tone));

  return (
    <div className={`${styles.wrap} ${styles.wide}`}>
      <RevealController />
      <LooseTape />

      <header className={styles.head} data-reveal>
        <h1 className={styles.title}>Notes</h1>
      </header>
      <p className={styles.lede}>
        Short notes on things I like, things I made, and anything else.
      </p>

      {NOTES.length === 0 ? (
        <p className={styles.empty}>The first notes are on their way.</p>
      ) : (
        <>
          <ul className={styles.key} aria-label="Colour key">
            {key.map((t) => (
              <li key={t.tone}>
                <span className={`${styles.swatch} ${styles[t.tone]}`} aria-hidden="true" />
                {t.label}
              </li>
            ))}
          </ul>
          <ol className={styles.board}>
            {NOTES.map((note, i) => (
              <PostIt key={note.slug} note={note} index={i} />
            ))}
          </ol>
          {NOTES.map((note, i) => (
            <NoteSpread
              key={note.slug}
              note={note}
              number={NOTES.length - i}
              inCategory={NOTES.filter((n) => noteTone(n.topic) === noteTone(note.topic)).length}
            />
          ))}
          <NoteSpreads />
          {/* local dev only: drafts never reach a production build */}
          {process.env.NODE_ENV === 'development' && <DraftToggle />}
        </>
      )}
    </div>
  );
}
