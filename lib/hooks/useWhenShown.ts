'use client';

import { useEffect, type RefObject } from 'react';

/**
 * Calls `onShow` once the element has scrolled into view AND the
 * `[data-reveal]` block around it (if any) has started to ink in, passing the
 * seconds still to wait for that block to show (0 once it already has).
 * Measured from the block's reveal (`data-revealed-at`), so a note seen long
 * after its block does not wait again. Ink drawn before then would
 * be drawn onto a transparent block, so handwriting and drawn marks use this
 * to start on time.
 */
export function useWhenShown(
  ref: RefObject<HTMLElement | SVGElement | null>,
  onShow: (wait: number) => void
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let alive = true;
    const block = el.closest<HTMLElement>('[data-reveal]');
    let mo: MutationObserver | null = null;

    const start = () => {
      if (!alive) return;
      const ink = block
        ? parseFloat(block.style.getPropertyValue('--ink-delay'))
        : NaN;
      const at = Number(block?.dataset.revealedAt);
      const elapsed = Number.isFinite(at) ? performance.now() - at : 0;
      const left = Number.isFinite(ink) ? ink + 150 - elapsed : 0;
      onShow(Math.max(0, left) / 1000);
    };
    const whenBlockShows = () => {
      if (!block || block.classList.contains('is-revealed')) return start();
      mo = new MutationObserver(() => {
        if (!block.classList.contains('is-revealed')) return;
        mo?.disconnect();
        start();
      });
      mo.observe(block, { attributes: true, attributeFilter: ['class'] });
    };

    // no IntersectionObserver (very old browsers): show at once
    if (!('IntersectionObserver' in window)) {
      whenBlockShows();
      return () => {
        alive = false;
        mo?.disconnect();
      };
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        whenBlockShows();
      },
      { rootMargin: '0px 0px -10% 0px' }
    );
    io.observe(el);
    return () => {
      alive = false;
      io.disconnect();
      mo?.disconnect();
    };
    // onShow is read once, when the element first shows
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
