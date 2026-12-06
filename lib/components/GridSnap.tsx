'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/** one grid cell, px. Matches --u in app/globals.css */
const U = 24;
/** boxes whose height grows with content: rounded up to whole cells */
const SNAP_H = '.panel, [data-snap]';
/** inline boxes (buttons, nav cells) whose width is rounded up to whole cells */
const SNAP_W = '[data-snap-w]';

/** next whole-cell size, or null when the size is already on the grid */
function cellsUp(size: number): number | null {
  const target = Math.ceil(size / U - 0.001) * U;
  return target - size > 0.01 ? target : null;
}

/**
 * Layout size, unaffected by transforms. offsetWidth/Height would also ignore
 * transforms but round to whole pixels, which hides the half pixel of a scaled
 * image; so use the exact rect unless the box is transformed right now (a
 * hover scale, the FutureButton puff), and fall back to offset* then.
 */
function layoutSize(el: HTMLElement, axis: 'w' | 'h'): number {
  if (getComputedStyle(el).transform === 'none') {
    const r = el.getBoundingClientRect();
    return axis === 'w' ? r.width : r.height;
  }
  return axis === 'w' ? el.offsetWidth : el.offsetHeight;
}

/** content width of an element's parent: the most a stretched child can use */
function parentContentWidth(el: HTMLElement): number {
  const p = el.parentElement;
  if (!p) return Infinity;
  const cs = getComputedStyle(p);
  return p.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
}

/** how many snapped boxes enclose this one (0 = outermost) */
function depth(el: HTMLElement): number {
  let d = 0;
  for (let p = el.parentElement; p; p = p.parentElement) {
    if (p.matches(SNAP_H)) d++;
  }
  return d;
}

/**
 * Widths. Measured as layout size (see layoutSize), so a transform in flight
 * never inflates the result. A box
 * stretched to its container is left alone: rounding it up would push it past
 * the column edge.
 */
function snapWidths() {
  const els = Array.from(document.querySelectorAll<HTMLElement>(SNAP_W));
  els.forEach((el) => (el.style.minWidth = ''));
  const plan = els.map((el) => {
    const w = layoutSize(el, 'w');
    const room = parentContentWidth(el);
    if (w >= room - 0.5) return null;
    const t = cellsUp(w);
    return t !== null && t <= room ? t : null;
  });
  els.forEach((el, i) => {
    const t = plan[i];
    if (t !== null) el.style.minWidth = `${t}px`;
  });
}

/**
 * Heights, innermost first: a container is only measured once the boxes
 * inside it have their final size. Each nesting level is one read pass and
 * one write pass, so a page costs a layout per level, not per box.
 */
function snapHeights() {
  const els = Array.from(document.querySelectorAll<HTMLElement>(SNAP_H));
  els.forEach((el) => (el.style.minHeight = ''));
  document.body.style.minHeight = '';

  const levels = new Map<number, HTMLElement[]>();
  els.forEach((el) => {
    const d = depth(el);
    levels.set(d, [...(levels.get(d) ?? []), el]);
  });
  const order = [...levels.keys()].sort((a, b) => b - a);
  for (const d of order) {
    const group = levels.get(d)!;
    const plan = group.map((el) => cellsUp(layoutSize(el, 'h')));
    group.forEach((el, i) => {
      const t = plan[i];
      if (t !== null) el.style.minHeight = `${t}px`;
    });
  }

  // the page last, so the sheet frame closes on a line
  const t = cellsUp(layoutSize(document.body, 'h'));
  if (t !== null) document.body.style.minHeight = `${t}px`;
}

/** Snap every box now, synchronously. For code that is about to measure
    where something sits (lib/navAnchor), so it measures the final layout and
    nothing moves a frame later. */
export function snapGrid() {
  snapWidths();
  snapHeights();
}

/**
 * Keeps content-sized boxes on the 24px grid.
 *
 * CSS puts every padding, gap and line of text on a multiple of 24px, so most
 * boxes land on the grid by construction. What CSS cannot round is a size that
 * comes from content: the width of a button's label, the height of a
 * screenshot, a panel that wraps one line more on a narrow screen. This rounds
 * those up to whole cells.
 *
 * Re-runs on resize, on font load, on route change, and when boxes are added
 * anywhere in the page (the mobile menu, the /then reader swapping entries).
 */
export default function GridSnap() {
  const pathname = usePathname();

  useEffect(() => {
    let raf = 0;

    /* a box that changed size, or boxes added to the page, snap before the
       next paint: through a rAF they would paint unsnapped for one frame
       and then jump (the month buttons under a swapped /then entry) */
    const ro = new ResizeObserver(() => flush());
    const watched = new WeakSet<Element>();
    const watch = () => {
      document
        .querySelectorAll<HTMLElement>(`${SNAP_H}, ${SNAP_W}, main`)
        .forEach((el) => {
          if (watched.has(el)) return;
          watched.add(el);
          ro.observe(el);
        });
    };

    const run = () => {
      raf = 0;
      watch();
      snapWidths();
      snapHeights();
    };
    // a late fonts.ready after cleanup must not re-arm a dead observer
    let alive = true;
    function queue() {
      if (alive && !raf) raf = requestAnimationFrame(run);
    }
    function flush() {
      if (!alive) return;
      if (raf) cancelAnimationFrame(raf);
      run();
    }

    run();
    document.fonts?.ready.then(queue);
    window.addEventListener('resize', queue);
    window.addEventListener('load', queue);

    // new boxes anywhere in the page: childList only, so our own style
    // writes never trigger it
    const mo = new MutationObserver(flush);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      alive = false;
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('resize', queue);
      window.removeEventListener('load', queue);
      ro.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
