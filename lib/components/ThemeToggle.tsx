'use client';

import { useEffect, useState } from 'react';
import { Sun, Moon } from './icons';
import styles from './ThemeToggle.module.css';

const PAPER_LIGHT = '#f3f2ec';
const PAPER_DARK = '#15406f';

/** Keep <meta name="theme-color"> (mobile browser chrome) in step with the
 *  active theme. Static export can't do this server-side per visitor. */
function syncMeta(dark: boolean) {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', dark ? PAPER_DARK : PAPER_LIGHT);
}

type ViewTransitionDoc = Document & {
  startViewTransition?: (update: () => void) => unknown;
};

function prefersReducedMotion(): boolean {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

/**
 * Sun / moon button in the nav pill, immediately right of the brand.
 *
 * Every page load starts in the light theme; dark is only ever a click away
 * and is not remembered, so a fresh visit or a reload is light again. Moving
 * between pages keeps it (the nav, and <html>, stay mounted). Both icons are
 * always in the DOM; CSS shows one per data-theme.
 */
export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  // the site used to remember the choice; clear what earlier visits stored
  useEffect(() => {
    try {
      localStorage.removeItem('theme');
    } catch {
      /* storage disabled: nothing to clear */
    }
  }, []);

  const toggle = () => {
    const next = !isDark;
    const apply = () => {
      const root = document.documentElement;
      if (next) root.dataset.theme = 'dark';
      else delete root.dataset.theme;
      syncMeta(next);
    };
    /* the wipe (theme-wipe in globals.css) where View Transitions exist and
       motion is welcome; otherwise the theme switches at once */
    const doc = document as ViewTransitionDoc;
    if (typeof doc.startViewTransition === 'function' && !prefersReducedMotion()) {
      doc.startViewTransition(apply);
    } else {
      apply();
    }
    setIsDark(next);
  };

  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggle}
      aria-label={label}
      title={label}
      suppressHydrationWarning
    >
      <Sun className={styles.sun} />
      <Moon className={styles.moon} />
    </button>
  );
}
