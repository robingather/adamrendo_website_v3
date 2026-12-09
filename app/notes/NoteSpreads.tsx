'use client';

import { useEffect } from 'react';

/* the post-it's flight to the middle of the window and back */
const FLY_MS = 500;
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

function reducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** where a box is drawn: its centre, its size before rotation, its turn.
    The bounding rect of a tilted post-it is larger than the post-it, so the
    size comes from its layout box and its transform matrix instead. */
interface Place {
  cx: number;
  cy: number;
  w: number;
  h: number;
  turn: number;
}

function placeOf(el: HTMLElement): Place {
  const r = el.getBoundingClientRect();
  const m = new DOMMatrixReadOnly(getComputedStyle(el).transform === 'none' ? undefined : getComputedStyle(el).transform);
  const scale = Math.hypot(m.a, m.b);
  return {
    cx: r.left + r.width / 2,
    cy: r.top + r.height / 2,
    w: el.offsetWidth * scale,
    h: el.offsetHeight * scale,
    turn: (Math.atan2(m.b, m.a) * 180) / Math.PI,
  };
}

/** the transform that lays `card` (upright, untransformed) over `from`.
    The card is the post-it at the same size, so this is a move and a turn,
    and its words stay on it all the way. */
function overPlace(card: HTMLElement, from: Place): string {
  const to = placeOf(card);
  return `translate(${from.cx - to.cx}px, ${from.cy - to.cy}px) rotate(${from.turn}deg) scale(${from.w / to.w}, ${from.h / to.h})`;
}


/** freeze the page under the dialog, keeping the scrollbar's room so the
    grid does not shift */
function freeze(on: boolean) {
  const root = document.documentElement;
  if (on) {
    const sbw = window.innerWidth - root.clientWidth;
    root.style.overflow = 'hidden';
    if (sbw > 0) root.style.paddingRight = `${sbw}px`;
  } else {
    root.style.overflow = '';
    root.style.paddingRight = '';
  }
}

/**
 * Drives the overview boards (NoteSpread) on /notes. A click on a post-it
 * ([data-note-open]) opens its note's board: the post-it flies from its
 * place on the board to the middle, and the pieces round it ink in. Close,
 * Escape or a click on the empty paper sends it back. The open board's slug
 * is the URL's hash, so /notes/#slug (the home page's post-its) opens it.
 * Drop once on the page, after the dialogs.
 */
export default function NoteSpreads() {
  useEffect(() => {
    /* `flew`: the post-it flew out of its face, so it flies back into it */
    let open: { dialog: HTMLDialogElement; face: HTMLElement | null; flew: boolean } | null = null;
    let closing = false;

    const dialogFor = (slug: string) =>
      document.querySelector<HTMLDialogElement>(`dialog[data-note-spread="${CSS.escape(slug)}"]`);
    const faceFor = (slug: string) =>
      document.querySelector<HTMLElement>(`[data-note-open="${CSS.escape(slug)}"] [data-note-face]`);

    const show = (slug: string, fly: boolean) => {
      const dialog = dialogFor(slug);
      if (!dialog || open) return;
      const face = faceFor(slug);
      freeze(true);
      dialog.showModal();
      dialog.dataset.state = 'open';
      open = { dialog, face, flew: false };
      history.replaceState(history.state, '', `#${slug}`);

      const card = dialog.querySelector<HTMLElement>('[data-spread-card]');
      if (!card || !face || !fly || reducedMotion()) return;
      const from = placeOf(face);
      face.style.visibility = 'hidden';
      open.flew = true;
      card.animate([{ transform: overPlace(card, from) }, { transform: 'none' }], {
        duration: FLY_MS,
        easing: EASE,
      });
    };

    const hide = () => {
      if (!open || closing) return;
      const { dialog, face, flew } = open;
      const card = dialog.querySelector<HTMLElement>('[data-spread-card]');
      const done = () => {
        dialog.close();
        delete dialog.dataset.state;
        if (face) face.style.visibility = '';
        freeze(false);
        history.replaceState(history.state, '', location.pathname + location.search);
        open = null;
        closing = false;
      };
      const rect = face?.getBoundingClientRect();
      const onScreen = rect && rect.bottom > 0 && rect.top < window.innerHeight;
      if (!flew || !card || !face || !onScreen || reducedMotion()) {
        done();
        return;
      }
      closing = true;
      dialog.dataset.state = 'closing';
      // the face is hidden, not moved: its place is still exact
      const home = placeOf(face);
      const to = overPlace(card, home);
      card
        .animate([{ transform: 'none' }, { transform: to }], {
          duration: FLY_MS,
          easing: EASE,
          fill: 'forwards',
        })
        .finished.then(() => {
          done();
          card.getAnimations({ subtree: true }).forEach((a) => a.cancel());
        });
    };

    // capture, so a post-it's Link does not also navigate
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target as Element;
      const trigger = target.closest<HTMLElement>('[data-note-open]');
      if (trigger?.dataset.noteOpen && dialogFor(trigger.dataset.noteOpen)) {
        e.preventDefault();
        e.stopPropagation();
        show(trigger.dataset.noteOpen, true);
        return;
      }
      if (!open) return;
      // a link out of the board (Read the note): unfreeze the page now, so
      // the next page starts at its top; the dialog goes when this unmounts
      if (target.closest('a[href]') && !target.closest('[data-spread-close]')) {
        freeze(false);
        return;
      }
      // the close button, or the empty paper round the pieces
      if (target.closest('[data-spread-close]') || target === open.dialog || target.matches('[data-spread-board], [data-spread-board] > *')) {
        e.preventDefault();
        hide();
      }
    };

    // Escape: close with the flight home, not at once
    const onCancel = (e: Event) => {
      e.preventDefault();
      hide();
    };

    // a link inside the board (Read the note, About) leaves the page, which
    // unmounts the dialogs: unfreeze the page on the way out
    const tidy = () => {
      if (!open) return;
      open.dialog.close();
      if (open.face) open.face.style.visibility = '';
      freeze(false);
      open = null;
    };

    const fromHash = () => {
      let slug = '';
      try {
        slug = decodeURIComponent(location.hash.slice(1));
      } catch {
        return; // a malformed hash: no board to open
      }
      if (slug && !open) show(slug, false);
    };

    const dialogs = Array.from(document.querySelectorAll<HTMLDialogElement>('dialog[data-note-spread]'));
    document.addEventListener('click', onClick, true);
    dialogs.forEach((d) => d.addEventListener('cancel', onCancel));
    window.addEventListener('hashchange', fromHash);
    fromHash();

    return () => {
      document.removeEventListener('click', onClick, true);
      dialogs.forEach((d) => d.removeEventListener('cancel', onCancel));
      window.removeEventListener('hashchange', fromHash);
      tidy();
    };
  }, []);

  return null;
}
