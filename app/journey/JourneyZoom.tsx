'use client';

import { useEffect } from 'react';

/**
 * Click a screenshot on the journey page and it flies to the middle of the
 * viewport, big (0.55s eased). Click it again, click outside it, move the
 * cursor off it, or press Escape to send it home. Page scroll is frozen while
 * one is open so it returns to the same spot.
 *
 * Same intent as the click-to-zoom half of lib/components/DrawingWaft.tsx, but
 * it animates a `position: fixed` CLONE appended to <body>, not the image in
 * place. In v2 journey images sat inside frosted cards (backdrop-filter); scaling one
 * in place forces the browser to re-rasterise the frosted card every frame and
 * locks the renderer. The clone has no such ancestor.
 *
 * No-op under prefers-reduced-motion, same as DrawingWaft. Drop once per page.
 */
const ZOOM_MARGIN = 0.9; // fraction of the viewport the zoomed image may fill
const ZOOM_MAX_W = 1100; // px cap on the zoomed width
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const DUR = 550; // ms, matches DrawingWaft

export default function JourneyZoom() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const imgs = Array.from(
      document.querySelectorAll<HTMLImageElement>('img[data-journey-zoom]')
    );
    if (imgs.length === 0) return;

    const root = document.documentElement;
    let overlay: HTMLImageElement | null = null; // the fixed clone in flight
    let origin: HTMLImageElement | null = null; // the source image it stands in for
    let armed = false; // has the pointer been over the clone yet
    let closing = false;
    let fallback = 0;

    const open = (src: HTMLImageElement) => {
      const r = src.getBoundingClientRect();
      const cs = getComputedStyle(src);
      origin = src;
      armed = false;
      closing = false;

      // freeze the page so home stays put
      const sbw = window.innerWidth - root.clientWidth;
      root.style.overflow = 'hidden';
      if (sbw > 0) root.style.paddingRight = `${sbw}px`;

      overlay = document.createElement('img');
      overlay.src = src.currentSrc || src.src;
      overlay.alt = src.alt;
      Object.assign(overlay.style, {
        position: 'fixed',
        left: `${r.left}px`,
        top: `${r.top}px`,
        width: `${r.width}px`,
        height: `${r.height}px`,
        margin: '0',
        borderRadius: cs.borderRadius,
        borderWidth: cs.borderWidth,
        borderStyle: cs.borderStyle,
        borderColor: cs.borderColor,
        objectFit: 'cover',
        zIndex: '2000',
        cursor: 'zoom-out',
        transition: `transform ${DUR}ms ${EASE}, box-shadow ${DUR}ms ease`,
        boxShadow: '0 40px 120px -30px rgba(var(--shadow-ink-rgb), 0.5)',
        willChange: 'transform',
      });
      document.body.appendChild(overlay);
      src.style.visibility = 'hidden';

      // scale about the clone's own centre, then translate that centre to the
      // viewport centre
      const scale = Math.min(
        Math.min(window.innerWidth * ZOOM_MARGIN, ZOOM_MAX_W) / r.width,
        (window.innerHeight * ZOOM_MARGIN) / r.height
      );
      const tx = window.innerWidth / 2 - (r.left + r.width / 2);
      const ty = window.innerHeight / 2 - (r.top + r.height / 2);

      // the page renders a ~460-800px variant; the clone is a plain <img>, so
      // point it straight at the original for a sharp blow-up
      if (src.dataset.full) overlay.src = src.dataset.full;

      requestAnimationFrame(() => {
        if (!overlay) return;
        overlay.style.transform = `translate(${tx.toFixed(1)}px, ${ty.toFixed(
          1
        )}px) scale(${scale.toFixed(4)})`;
      });

      const arm = (ev: TransitionEvent) => {
        if (ev.propertyName !== 'transform') return;
        overlay?.removeEventListener('transitionend', arm);
        armed = true;
      };
      overlay.addEventListener('transitionend', arm);
      overlay.addEventListener('click', (ev) => {
        ev.stopPropagation();
        close();
      });
    };

    const close = () => {
      if (!overlay || closing) return;
      closing = true;
      const el = overlay;
      el.style.transform = '';
      el.style.boxShadow = '0 40px 120px -30px rgba(var(--shadow-ink-rgb), 0)';

      const finish = () => {
        el.removeEventListener('transitionend', done);
        window.clearTimeout(fallback);
        el.remove();
        if (origin) origin.style.visibility = '';
        origin = null;
        overlay = null;
        closing = false;
        root.style.overflow = '';
        root.style.paddingRight = '';
      };
      const done = (ev: TransitionEvent) => {
        if (ev.propertyName === 'transform') finish();
      };
      el.addEventListener('transitionend', done);
      fallback = window.setTimeout(finish, DUR + 150);
    };

    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') close();
    };
    const onDocClick = () => {
      if (overlay && !closing) close();
    };
    const onMove = (ev: PointerEvent) => {
      if (!overlay || !armed || closing) return;
      const r = overlay.getBoundingClientRect();
      if (
        ev.clientX < r.left ||
        ev.clientX > r.right ||
        ev.clientY < r.top ||
        ev.clientY > r.bottom
      ) {
        close();
      }
    };

    imgs.forEach((im) => {
      im.style.cursor = 'zoom-in';
      im.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (overlay) close();
        else open(im);
      });
    });
    window.addEventListener('keydown', onKey);
    document.addEventListener('click', onDocClick);
    if (window.matchMedia('(pointer: fine)').matches) {
      window.addEventListener('pointermove', onMove, { passive: true });
    }

    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onDocClick);
      window.removeEventListener('pointermove', onMove);
      window.clearTimeout(fallback);
      overlay?.remove();
      root.style.overflow = '';
      root.style.paddingRight = '';
      imgs.forEach((im) => {
        im.style.visibility = '';
        im.style.cursor = '';
      });
    };
  }, []);

  return null;
}
