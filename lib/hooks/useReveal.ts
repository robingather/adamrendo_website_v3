'use client';

import { useEffect } from 'react';

/**
 * Reveals every `[data-reveal]` element as it scrolls into view: the content
 * inks in where it stands (globals.css `ink-in`). Nothing floats, slides or
 * traces. `data-reveal-delay` (ms) staggers an element after its batch.
 * Under reduced motion everything is shown at once (globals.css also forces
 * those elements visible).
 */
export function useReveal() {
  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]')
    );
    if (els.length === 0) return;

    const reduce = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          io.unobserve(el);
          const delay = Number(el.dataset.revealDelay ?? 0);
          el.style.setProperty('--ink-delay', `${delay}ms`);
          // lets a note inside measure how much of that wait is left
          el.dataset.revealedAt = String(performance.now());
          el.classList.add('is-revealed');
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0 }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
