'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import styles from './ProjectCard.module.css';

/* the middle band of the viewport a sheet must reach to open by itself */
const FOCUS_BAND = '-38% 0px -38% 0px';
/* how long it must stay there first, ms */
const DWELL = 700;
/* and never sooner than this after it inked in, ms */
const MIN_FOLDED = 1200;
/* below this width the sheet stacks, and does not fold (CSS mirrors it) */
const NO_FOLD = '(max-width: 780px), (prefers-reduced-motion: reduce)';

/**
 * The left half of a project sheet, folded over the right like a booklet:
 * the cover (outside, `children`: the project's mark and name) and, on its
 * inside, a copy of the text half (`front`) that shows as it turns over. It
 * opens the sheet, by setting `data-open` on the card, once the sheet has
 * sat in the middle of the viewport for a moment, or at once when the card
 * is clicked or a link in it gets focus. Stacked or under reduced motion
 * the sheet is open from the start.
 */
export default function SheetFold({
  front,
  children,
}: {
  front: ReactNode;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = ref.current?.closest<HTMLElement>('article');
    if (!card) return;
    let timer = 0;
    let io: IntersectionObserver | null = null;
    const cleanup = () => {
      io?.disconnect();
      window.clearTimeout(timer);
      card.removeEventListener('click', open);
      card.removeEventListener('focusin', open);
    };
    function open() {
      if (!card || card.hasAttribute('data-open')) return;
      card.setAttribute('data-open', '');
      cleanup();
    }
    const openAfterDwell = () => {
      const at = Number(card.dataset.revealedAt);
      const folded = Number.isFinite(at) ? at + MIN_FOLDED - performance.now() : 0;
      window.clearTimeout(timer);
      timer = window.setTimeout(open, Math.max(DWELL, folded));
    };

    if (window.matchMedia(NO_FOLD).matches || !('IntersectionObserver' in window)) {
      open();
      return;
    }

    io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) openAfterDwell();
        else window.clearTimeout(timer);
      },
      { rootMargin: FOCUS_BAND }
    );
    io.observe(card);
    card.addEventListener('click', open);
    card.addEventListener('focusin', open);
    return cleanup;
  }, []);

  return (
    <div ref={ref} className={styles.flap} aria-hidden="true">
      <div className={styles.flapInside} inert>
        {front}
      </div>
      <div className={styles.flapCover}>
        <div className={styles.cover}>{children}</div>
      </div>
    </div>
  );
}
