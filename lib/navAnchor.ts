/*
 * Month-to-month paging (Now and Then) keeps the reader where they were: the
 * button they pressed stays under their pointer instead of the page jumping
 * to the top. Before leaving, `saveAnchor` notes which nav the button sits in
 * (`data-anchor="head"` or `"foot"`, on its nav) and how far down the
 * window it was; after the new month renders, `restoreAnchor` scrolls so the
 * same nav sits at the same height again (entries differ in length, so the
 * scroll offset alone would not do).
 */
const KEY = 'nav-anchor';

interface Anchor {
  kind: string;
  top: number;
}

export function saveAnchor(button: Element) {
  const nav = button.closest<HTMLElement>('[data-anchor]');
  if (!nav) return;
  const anchor: Anchor = {
    kind: nav.dataset.anchor ?? '',
    top: nav.getBoundingClientRect().top,
  };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(anchor));
  } catch {
    // storage off: the page simply keeps its scroll
  }
}

function align(anchor: Anchor) {
  const nav = document.querySelector(`[data-anchor="${anchor.kind}"]`);
  if (!nav) return;
  const delta = nav.getBoundingClientRect().top - anchor.top;
  if (Math.abs(delta) > 1) window.scrollBy({ top: delta, behavior: 'instant' });
}

/** Re-align now and once more after layout settles (GridSnap rounds heights). */
export function restoreAnchor() {
  let anchor: Anchor | null = null;
  try {
    const raw = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    anchor = raw ? (JSON.parse(raw) as Anchor) : null;
  } catch {
    return;
  }
  if (!anchor) return;
  const a = anchor;
  align(a);
  requestAnimationFrame(() => requestAnimationFrame(() => align(a)));
}
