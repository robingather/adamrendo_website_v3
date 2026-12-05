'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import { Flip } from '@/lib/components/icons';
import type { Drawing } from '@/lib/types';
import { drawingCode, drawingTilt } from '@/content/drawings';
import styles from './Drawings.module.css';

/** ms a turned-over tile waits, cursor gone, before turning back on its own */
const RETURN_DELAY = 3000;

/**
 * Widest a plate is ever drawn: 336px in the 3-column desktop table, about
 * 45vw at two columns, and the full content width less two cells at one
 * column. Mirrors the breakpoints in Drawings.module.css.
 */
const TILE_SIZES =
  '(max-width: 560px) calc(100vw - 5rem), (max-width: 900px) 45vw, 336px';

/**
 * One drawing in the gallery.
 *
 * A piece with a `wip` shot gets a small button in the bottom-right corner of
 * the frame; pressing it turns the drawing over to show the earlier stage.
 * The button carries `data-waft-ignore` so DrawingWaft leaves its clicks alone
 * and pressing it doesn't also zoom the tile.
 *
 * Once the cursor leaves a turned-over tile it turns back by itself, so the
 * gallery settles to its finished pieces without anyone tidying up after it.
 */
export default function DrawingTile({
  drawing,
  priority = false,
}: {
  drawing: Drawing;
  /** set on the first row: those tiles are the LCP and must not lazy-load */
  priority?: boolean;
}) {
  const [flipped, setFlipped] = useState(false);
  const [hovered, setHovered] = useState(false);
  const wip = drawing.wip;
  const matClass = drawing.bare ? `${styles.mat} ${styles.bare}` : styles.mat;
  /* on the wall, each sheet hangs a little crooked (ignored by the ruled
     table and the bare style) */
  const hang = { '--hang': `${drawingTilt(drawing.title)}deg` } as CSSProperties;

  // the timer restarts whenever either flag changes, so coming back to the tile
  // cancels the return and leaving again starts a fresh three seconds
  useEffect(() => {
    if (!flipped || hovered) return;
    const t = window.setTimeout(() => setFlipped(false), RETURN_DELAY);
    return () => window.clearTimeout(t);
  }, [flipped, hovered]);

  /* data-full is the original, un-resized file. The grid only ever loads a
     variant sized for the tile, but click-to-zoom scales that tile to ~900px
     with a CSS transform, which never re-fetches. DrawingWaft reads this
     attribute on zoom and swaps the source in, so the big file is fetched once,
     on demand, only for the piece someone actually opened. */
  const front = (
    <>
      <Image
        src={drawing.src}
        alt={drawing.alt}
        width={drawing.width}
        height={drawing.height}
        sizes={TILE_SIZES}
        priority={priority}
        data-full={drawing.src}
        className={styles.img}
      />
      <span className={styles.tint} aria-hidden="true" />
    </>
  );

  // A tile with nothing to turn over keeps the plain markup: no preserve-3d, no
  // promoted layer, nothing for the waft to drag around 22 times a frame.
  if (!wip) {
    return (
      <figure className={matClass} style={hang} data-reveal>
        <div className={`${styles.frame} vignette`} data-waft>
          {front}
        </div>
        <Caption drawing={drawing} flipped={false} />
      </figure>
    );
  }

  // `vignette` isolates the blueprint tint blend. On a flipping tile it sits on
  // the faces, not the frame: anything that groups the element holding the
  // preserve-3d subtree flattens the turn onto the CPU.
  const face = `${styles.face} vignette`;

  return (
    <figure className={matClass} style={hang} data-reveal>
      <div
        className={`${styles.frame} ${styles.frameFlip}`}
        data-waft
        data-waft-flip
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        {/* data-face marks which side is which for DrawingWaft, which swaps in
            the full-resolution file for the facing side only on zoom */}
        <div
          className={styles.flipper}
          data-flipper
          data-flipped={flipped ? '' : undefined}
        >
          <div className={face} data-face="front">
            {front}
          </div>

          <div className={`${face} ${styles.back}`} data-face="back">
            <Image
              src={wip.src}
              alt={wip.alt}
              width={wip.width}
              height={wip.height}
              sizes={TILE_SIZES}
              data-full={wip.src}
              className={styles.img}
            />
            <span className={styles.tint} aria-hidden="true" />
          </div>
        </div>

        <button
          type="button"
          className={styles.flipBtn}
          data-waft-ignore
          aria-pressed={flipped}
          aria-label={
            flipped
              ? `Show the finished ${drawing.title}`
              : `Show ${drawing.title} in progress`
          }
          onClick={() => setFlipped((f) => !f)}
        >
          <Flip className={styles.flipIcon} />
        </button>
      </div>

      <Caption drawing={drawing} flipped={flipped} />
    </figure>
  );
}

function Caption({
  drawing,
  flipped,
}: {
  drawing: Drawing;
  flipped: boolean;
}) {
  return (
    <figcaption className={styles.caption}>
      <span className={styles.captionTitle}>
        <span className={styles.plateNo}>
          {drawingCode(drawing)}
        </span>
        {drawing.title}
        {flipped ? <span className={styles.wipTag}> in progress</span> : null}
      </span>
      {drawing.year ? (
        <span className={styles.captionYear}>{drawing.year}</span>
      ) : null}
    </figcaption>
  );
}
