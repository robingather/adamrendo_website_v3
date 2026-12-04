'use client';

import { useEffect } from 'react';

/**
 * The cursor moves like a slow draught through the drawings: it nudges nearby
 * pieces sideways (never vertically) and tilts them in 3D so they lean away.
 * Whichever piece the cursor is over rises above the rest — scaled up, lifted
 * toward the viewer, deeper shadow.
 *
 * Click a piece and it flies to the middle of the screen, big. Clicking it
 * again, moving the cursor off it, or pressing Escape sends it smoothly home.
 *
 * No-op under prefers-reduced-motion. Drop once per page; drives every
 * [data-waft].
 */
const RADIUS = 520; // px of influence
const SOFT_X = 240; // px — how gradually the left↔right pan crosses through centre
const SOFT_Y = 190; // px — same for the up↕down lean
const STRENGTH = 30; // max sideways drift in px
const TILT_Y = 26; // max left/right lean (rotateY) in deg
const TILT_X = 7; // max up/down lean (rotateX) in deg
const LIFT_SCALE = 0.09; // extra scale on the hovered piece
const LIFT_Z = 46; // px toward the viewer on the hovered piece
const EASE_IN = 0.05; // drift toward the draught
const EASE_OUT = 0.035; // settle back
const ZOOM_MARGIN = 0.86; // fraction of the shorter viewport axis the zoomed piece fills
const ZOOM_MAX = 900; // px cap on the zoomed size

export default function DrawingWaft() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const tiles = Array.from(
      document.querySelectorAll<HTMLElement>('[data-waft]')
    );
    if (tiles.length === 0) return;

    // flip tiles must never get the 1px rim: it is drawn on the frame, which
    // does not turn, so it hangs in place while the drawing rotates behind it
    const isFlip = tiles.map((el) => el.hasAttribute('data-waft-flip'));

    // slight per-tile variation so a row doesn't move as one rigid slab
    const state = tiles.map(() => ({
      x: 0,
      rx: 0,
      ry: 0,
      l: 0,
      tx: 0,
      trx: 0,
      try_: 0,
      tl: 0,
      k: 0.82 + Math.random() * 0.36,
    }));
    let pointerX = -1e6;
    let pointerY = -1e6;
    let active = false;
    let raf = 0;

    // ---- click-to-zoom -----------------------------------------------------
    let focused: number | null = null;
    let armed = false; // has the pointer entered the zoomed piece yet
    const settling = new Set<number>(); // pieces mid flight back home
    const root = document.documentElement;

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

      focused = i;
      armed = false;
      settling.delete(i);

      // freeze the page so home stays where it is
      const sbw = window.innerWidth - root.clientWidth;
      root.style.overflow = 'hidden';
      if (sbw > 0) root.style.paddingRight = `${sbw}px`;

      const s = state[i];
      s.x = s.rx = s.ry = s.l = 0;
      s.tx = s.trx = s.try_ = s.tl = 0;

      if (mat) mat.style.zIndex = '400';
      el.style.transition =
        'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.55s ease';
      el.style.boxShadow =
        '0 50px 140px -30px rgba(var(--waft-lift-rgb),0.72), 0 0 0 1px rgba(255,255,255,0.22)';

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
        el.style.transform = `translate(${tx.toFixed(1)}px, ${ty.toFixed(
          1
        )}px) scale(${scale.toFixed(4)})`;
      });
    };

    const unfocusTile = () => {
      if (focused === null) return;
      const i = focused;
      const el = tiles[i];
      const mat = el.parentElement;
      focused = null;
      armed = false;
      settling.add(i);

      el.style.transform = '';
      el.style.boxShadow = '';
      root.style.overflow = '';
      root.style.paddingRight = '';

      let fallback = 0;
      const finish = () => {
        el.removeEventListener('transitionend', done);
        window.clearTimeout(fallback);
        el.style.transition = '';
        el.style.transform = '';
        if (mat) mat.style.zIndex = '';
        settling.delete(i);
      };
      const done = (ev: TransitionEvent) => {
        if (ev.propertyName === 'transform') finish();
      };
      el.addEventListener('transitionend', done);
      fallback = window.setTimeout(finish, 750);
    };

    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') unfocusTile();
    };
    const onDocClick = (ev: MouseEvent) => {
      if (focused === null) return;
      const el = tiles[focused];
      if (!el.contains(ev.target as Node)) unfocusTile();
    };

    tiles.forEach((el, i) => {
      el.addEventListener('click', (ev) => {
        // controls that live on a tile (the WIP flip button) handle their own
        // clicks — pressing one must not also zoom the piece
        if ((ev.target as HTMLElement).closest('[data-waft-ignore]')) return;
        if (focused === i) unfocusTile();
        else if (focused === null) focusTile(i);
      });
      // arm as soon as the pointer touches the zoomed piece
      el.addEventListener('pointerenter', () => {
        if (focused === i) armed = true;
      });
    });
    window.addEventListener('keydown', onKey);
    document.addEventListener('click', onDocClick);

    // ---- waft loop -------------------------------------------------------
    const tick = () => {
      raf = 0;
      let moving = false;

      for (let i = 0; i < tiles.length; i++) {
        if (i === focused || settling.has(i)) {
          moving = true; // keep the loop alive during a flight
          continue;
        }

        const s = state[i];
        const mat = tiles[i].parentElement;

        if (active) {
          const r = tiles[i].getBoundingClientRect();
          const cx = r.left + r.width / 2;
          const cy = r.top + r.height / 2;
          const dx = cx - pointerX;
          const dy = cy - pointerY;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < RADIUS) {
            let env = (RADIUS - dist) / RADIUS;
            env = env * env * (3 - 2 * env); // radial fade, smoothstep
            // tanh eases the direction smoothly through zero as the cursor
            // crosses the tile's centre — no hard flip left↔right
            const nx = Math.tanh(dx / SOFT_X);
            const ny = Math.tanh(dy / SOFT_Y);
            s.tx = nx * env * STRENGTH * s.k;
            s.try_ = -nx * env * TILT_Y * s.k;
            s.trx = ny * env * TILT_X * s.k;
            const inside =
              pointerX > r.left &&
              pointerX < r.right &&
              pointerY > r.top &&
              pointerY < r.bottom;
            s.tl = inside ? 1 : Math.pow(env, 3.2);
          } else {
            s.tx = s.trx = s.try_ = s.tl = 0;
          }
        } else {
          s.tx = s.trx = s.try_ = s.tl = 0;
        }

        const e = active ? EASE_IN : EASE_OUT;
        s.x += (s.tx - s.x) * e;
        s.rx += (s.trx - s.rx) * e;
        s.ry += (s.try_ - s.ry) * e;
        s.l += (s.tl - s.l) * e;

        if (
          Math.abs(s.x) < 0.04 &&
          Math.abs(s.rx) < 0.02 &&
          Math.abs(s.ry) < 0.02 &&
          s.l < 0.01
        ) {
          s.x = s.rx = s.ry = s.l = 0;
          tiles[i].style.transform = '';
          tiles[i].style.boxShadow = '';
          if (mat) mat.style.zIndex = '';
        } else {
          const L = s.l;
          const rotZ = s.x * 0.025;
          const tz = (L * LIFT_Z).toFixed(1);
          const scale = (1 + L * LIFT_SCALE).toFixed(4);
          tiles[i].style.transform =
            `perspective(1000px) translate3d(${s.x.toFixed(2)}px, 0, ${tz}px) ` +
            `rotateX(${s.rx.toFixed(3)}deg) rotateY(${s.ry.toFixed(3)}deg) ` +
            `rotate(${rotZ.toFixed(3)}deg) scale(${scale})`;

          if (L > 0.015) {
            // warm pink lift glow — --waft-lift-rgb flips with the theme
            tiles[i].style.boxShadow =
              `0 ${(26 + 30 * L).toFixed(0)}px ${(54 + 46 * L).toFixed(0)}px -${(
                34 - 8 * L
              ).toFixed(0)}px rgba(var(--waft-lift-rgb),${(0.5 + 0.3 * L).toFixed(2)}), ` +
              `0 ${(12 * L).toFixed(0)}px ${(30 * L).toFixed(0)}px -${(8 * L).toFixed(
                0
              )}px rgba(var(--waft-lift-rgb),${(0.55 * L).toFixed(2)})` +
              (isFlip[i]
                ? ''
                : `, 0 0 0 1px rgba(255,255,255,${(0.12 + 0.1 * L).toFixed(2)})`);
            // a tile still growing must stack over one shrinking, whatever their size
            const growing = s.tl > s.l + 0.001;
            if (mat) {
              mat.style.zIndex = String(
                Math.round(L * 100) + (growing ? 200 : 0)
              );
            }
          } else {
            tiles[i].style.boxShadow = '';
            if (mat) mat.style.zIndex = '';
          }
          moving = true;
        }
      }

      if (moving || active) raf = requestAnimationFrame(tick);
    };

    const onMove = (ev: PointerEvent) => {
      pointerX = ev.clientX;
      pointerY = ev.clientY;
      active = true;
      // once armed, leaving the zoomed piece sends it home
      if (focused !== null && armed) {
        const r = tiles[focused].getBoundingClientRect();
        if (
          pointerX < r.left ||
          pointerX > r.right ||
          pointerY < r.top ||
          pointerY > r.bottom
        ) {
          unfocusTile();
          return;
        }
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      active = false;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    /* The waft is a cursor effect: on a touch screen there is nothing to follow,
       but the rAF loop would still transform up to 24 promoted tiles every frame
       over the blurred backdrop. Only the pointer listeners are gated, not the
       click handlers above — click-to-zoom is the only way to see a drawing
       large, and it must keep working on touch. */
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (fine) {
      window.addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('pointerleave', onLeave);
      window.addEventListener('blur', onLeave);
    }

    // removeEventListener on a listener that was never added is a no-op, so the
    // pointer three do not need the `fine` guard repeated here
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('blur', onLeave);
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onDocClick);
      if (raf) cancelAnimationFrame(raf);
      root.style.overflow = '';
      root.style.paddingRight = '';
      tiles.forEach((t) => {
        t.style.transform = '';
        t.style.boxShadow = '';
        t.style.transition = '';
        if (t.parentElement) t.parentElement.style.zIndex = '';
      });
    };
  }, []);

  return null;
}
