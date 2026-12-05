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

/**
 * Sun / moon button in the nav pill, immediately right of the brand.
 *
 * The <head> script in app/layout.tsx has already set
 * <html data-theme="dark"> (or not) before first paint. This component only
 * flips it on click and remembers the choice. Both icons are always in the
 * DOM; CSS shows one per data-theme, so the server-rendered markup is
 * theme-agnostic and there is no hydration mismatch or icon flicker.
 */
export default function ThemeToggle() {
  // lazy init reads the attribute the head script set, so the label is right
  // from the first client paint; server renders the light-default label
  const [isDark, setIsDark] = useState(
    () =>
      typeof document !== 'undefined' &&
      document.documentElement.dataset.theme === 'dark'
  );

  useEffect(() => {
    const dark = document.documentElement.dataset.theme === 'dark';
    setIsDark(dark);
    syncMeta(dark);
  }, []);

  const toggle = () => {
    const next = !isDark;
    const root = document.documentElement;
    if (next) root.dataset.theme = 'dark';
    else delete root.dataset.theme;
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {
      /* private mode / storage disabled — the toggle still works for this visit */
    }
    syncMeta(next);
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
