'use client';

import { useEffect } from 'react';

/**
 * Click a drawing and it flies to the middle of the screen, big. Clicking it
 * again, clicking elsewhere, moving the cursor off it, or pressing Escape
 * sends it smoothly home. The drawings sit still on the paper otherwise: no
 * hover motion.
 *
 * No-op under prefers-reduced-motion. Drop once per page; drives every
 * [data-waft] (the name is kept from the hover effect this file once ran).
 */
const ZOOM_MARGIN = 0.86; // fraction of the shorter viewport axis the zoomed piece fills
const ZOOM_MAX = 900; // px cap on the zoomed size
/* while zoomed, the sheet tilts a little in 3D under the mouse: the side
   the pointer is on leans away, up to TILT degrees at the viewport's edge,
   seen from PERSPECTIVE px away, as if held in the hand */
const TILT = 4;
const PERSPECTIVE = 1600;

export default function DrawingWaft() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const tiles = Array.from(
      document.querySelectorAll<HTMLElement>('[data-waft]')
    );
    if (tiles.length === 0) return;

    let focused: number | null = null;
    let armed = false; // has the pointer entered the zoomed piece yet
    const root = document.documentElement;
    /** the pending end of a flight home, per tile: cancelled if it reopens */
    const landing = new Map<number, () => void>();
    /** the zoomed tile's place and size, the tilt goes between them */
    let zoomMove = '';
    let zoomScale = '';
    const zoomTransform = (rx = 0, ry = 0) =>
      `${zoomMove} perspective(${PERSPECTIVE}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) ${zoomScale}`;

    const restingRect = (el: HTMLElement) => {
      const prevT = el.style.transform;
      const prevTr = el.style.transition;
      el.style.transition = 'none';
      el.style.transform = 'none';
      const r = el.getBoundingClientRect();
      el.style.transform = prevT;
      el.style.transition = prevTr;
      return r;
    };

    const focusTile = (i: number) => {
      const el = tiles[i];
      const mat = el.parentElement;
      const r = restingRect(el);
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const size = Math.min(vw, vh) * ZOOM_MARGIN;
      const scale = Math.min(size, ZOOM_MAX) / r.width;
      const tx = vw / 2 - (r.left + r.width / 2);
      const ty = vh / 2 - (r.top + r.height / 2);

      // reopened mid-flight home: drop that landing, or it would snap the
      // tile back and unfreeze nothing
      landing.get(i)?.();
      focused = i;
      armed = false;
      zoomMove = '';
      // lets CSS back a paperless (`bare`) drawing with a sheet while it is up
      el.dataset.zoomed = '';

      // freeze the page so home stays where it is
      const sbw = window.innerWidth - root.clientWidth;
      root.style.overflow = 'hidden';
      if (sbw > 0) root.style.paddingRight = `${sbw}px`;

      if (mat) mat.style.zIndex = '400';
      el.style.transition =
        'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.55s ease';
      // flip tiles get no rim: it would sit on the frame, which does not turn,
      // and hang in place while the drawing rotates behind it
      el.style.boxShadow =
        '0 50px 140px -30px rgba(var(--waft-lift-rgb),0.72)' +
        (el.hasAttribute('data-waft-flip')
          ? ''
          : ', 0 0 0 1px rgba(255,255,255,0.22)');

      /* The grid loads a variant sized for a ~370px tile; zooming scales that
         to ~900px with a transform, which never re-fetches on its own. Point
         the face being looked at at its original file so the piece is sharp.
         Layout is safe: restingRect has already measured, and the width/height
         attributes do not change.
         Scoped to the facing side on purpose. A flip tile holds a second,
         quite different drawing on its back, and fetching that original too
         would download a large image nobody asked to see. */
      const flipper = el.querySelector('[data-flipper]');
      const facing = el.querySelector(
        flipper?.hasAttribute('data-flipped')
          ? '[data-face="back"]'
          : '[data-face="front"]'
      );
      (facing ?? el)
        .querySelectorAll<HTMLImageElement>('img[data-full]')
        .forEach((img) => {
          const full = img.dataset.full;
          if (full && !img.src.endsWith(full)) {
            img.removeAttribute('srcset');
            img.src = full;
          }
        });

      const arm = (ev: TransitionEvent) => {
        if (ev.propertyName !== 'transform') return;
        el.removeEventListener('transitionend', arm);
        if (focused === i) armed = true;
      };
      el.addEventListener('transitionend', arm);

      // let the browser commit the starting state before animating
      requestAnimationFrame(() => {
        if (focused !== i) return;
        zoomMove = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px)`;
        zoomScale = `scale(${scale.toFixed(4)})`;
        el.style.transform = zoomTransform();
      });
    };

    const unfocusTile = () => {
      if (focused === null) return;
      const i = focused;
      const el = tiles[i];
      const mat = el.parentElement;
      focused = null;
      armed = false;
      zoomMove = '';

      el.style.transform = '';
      el.style.boxShadow = '';
      root.style.overflow = '';
      root.style.paddingRight = '';

      let fallback = 0;
      const cancel = () => {
        el.removeEventListener('transitionend', done);
        window.clearTimeout(fallback);
        landing.delete(i);
      };
      const finish = () => {
        cancel();
        el.style.transition = '';
        el.style.transform = '';
        // the bare drawing's paper backing stays for the whole flight home
        delete el.dataset.zoomed;
        if (mat) mat.style.zIndex = '';
      };
      const done = (ev: TransitionEvent) => {
        if (ev.propertyName === 'transform') finish();
      };
      el.addEventListener('transitionend', done);
      fallback = window.setTimeout(finish, 750);
      landing.set(i, cancel);
    };

    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') unfocusTile();
    };
    const onDocClick = (ev: MouseEvent) => {
      if (focused === null) return;
      const el = tiles[focused];
      if (!el.contains(ev.target as Node)) unfocusTile();
    };

    const tileHandlers = tiles.map((el, i) => {
      const onClick = (ev: MouseEvent) => {
        // controls that live on a tile (the WIP flip button) handle their own
        // clicks: pressing one must not also zoom the piece
        if ((ev.target as HTMLElement).closest('[data-waft-ignore]')) return;
        if (focused === i) unfocusTile();
        else if (focused === null) focusTile(i);
      };
      // arm as soon as the pointer touches the zoomed piece
      const onEnter = () => {
        if (focused === i) armed = true;
      };
      el.addEventListener('click', onClick);
      el.addEventListener('pointerenter', onEnter);
      return { el, onClick, onEnter };
    });
    window.addEventListener('keydown', onKey);
    document.addEventListener('click', onDocClick);

    /* the slight tilt: the pointer's offset from the viewport centre, -1..1
       on each axis. Pointer right: the right side leans away (rotateY +);
       pointer up: the top leans away (rotateX +). Waits for the flight's
       target, set in focusTile's animation frame. */
    const tilt = (el: HTMLElement, x: number, y: number) => {
      if (!zoomMove) return;
      const nx = (x / window.innerWidth) * 2 - 1;
      const ny = (y / window.innerHeight) * 2 - 1;
      el.style.transform = zoomTransform(-ny * TILT, nx * TILT);
    };

    // once armed, leaving the zoomed piece sends it home
    const onMove = (ev: PointerEvent) => {
      const pointerX = ev.clientX;
      const pointerY = ev.clientY;
      if (focused === null) return;
      if (ev.pointerType === 'mouse') tilt(tiles[focused], pointerX, pointerY);
      if (!armed) return;
      const r = tiles[focused].getBoundingClientRect();
      if (
        pointerX < r.left ||
        pointerX > r.right ||
        pointerY < r.top ||
        pointerY > r.bottom
      ) {
        unfocusTile();
      }
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onDocClick);
      tileHandlers.forEach(({ el, onClick, onEnter }) => {
        el.removeEventListener('click', onClick);
        el.removeEventListener('pointerenter', onEnter);
      });
      landing.forEach((cancel) => cancel());
      root.style.overflow = '';
      root.style.paddingRight = '';
      tiles.forEach((t) => {
        t.style.transform = '';
        t.style.boxShadow = '';
        t.style.transition = '';
        delete t.dataset.zoomed;
        if (t.parentElement) t.parentElement.style.zIndex = '';
      });
    };
  }, []);

  return null;
}
