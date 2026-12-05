'use client';

import { useRef, useState } from 'react';
import { useWhenShown } from '@/lib/hooks/useWhenShown';
import type { TegakiBundle, TegakiRenderer as Renderer } from 'tegaki/react';
import styles from './HandNote.module.css';

type Kit = { TegakiRenderer: typeof Renderer; font: TegakiBundle };

/* Tegaki and the Caveat stroke data (about 700 KB of glyph paths) load once,
   on demand, the first time any note scrolls into view. Pages without a note
   never fetch them. */
let kit: Promise<Kit> | null = null;
function loadKit(): Promise<Kit> {
  kit ??= Promise.all([
    import('tegaki/react'),
    import('tegaki/fonts/caveat'),
  ])
    .then(([react, font]) => ({
      TegakiRenderer: react.TegakiRenderer,
      font: font.default,
    }))
    .catch((err: unknown) => {
      // forget the failure so a later note (or route) can try again
      kit = null;
      throw err;
    });
  return kit;
}

type Props = {
  /** what is written. Also given to screen readers as plain text */
  text: string;
  /** places and sizes the note (font-size, position, rotation) */
  className?: string;
  /** seconds to wait after the note comes into view */
  delay?: number;
  /** writing speed, 1 = Tegaki's natural hand */
  speed?: number;
};

/**
 * A note handwritten onto the sheet with Tegaki, in the accent ink. It is
 * written once, when it first scrolls into view. Under reduced motion it
 * appears already written. The canvas copy is aria-hidden; a visually hidden
 * plain copy carries the text for screen readers and search.
 */
export default function HandNote({ text, className, delay = 0, speed = 4.5 }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [k, setK] = useState<Kit | null>(null);
  /** extra wait, s: until the revealing block around the note has inked in */
  const [wait, setWait] = useState(0);

  useWhenShown(ref, (w) => {
    const seen = performance.now();
    loadKit().then(
      (loaded) => {
        // Tegaki's delay counts from mount: take off the time spent loading
        setWait(Math.max(0, w - (performance.now() - seen) / 1000));
        setK(loaded);
      },
      // no network for the kit: the note stays as screen-reader text only
      () => undefined
    );
  });

  return (
    <span ref={ref} className={`${styles.note} ${className ?? ''}`}>
      <span className="sr-only">{text}</span>
      <span className={styles.ink} aria-hidden="true">
        {k && (
          // Tegaki lays out to its container's width, and this note is
          // absolutely placed, so it has none of its own: an invisible copy
          // of the text in the same face gives it one
          <span className={styles.sizer} style={{ fontFamily: k.font.family }}>
            {text}
          </span>
        )}
        {k && (
          <k.TegakiRenderer
            as="span"
            className={styles.layer}
            font={k.font}
            time={{ mode: 'uncontrolled', speed, delay: delay + wait }}
            reducedMotion="user"
          >
            {text}
          </k.TegakiRenderer>
        )}
      </span>
    </span>
  );
}
