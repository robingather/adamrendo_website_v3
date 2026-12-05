'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import { sheetFor } from '@/lib/sheets';
import styles from './Nav.module.css';

const LINKS = [
  { href: '/now', label: 'Now' },
  { href: '/notes', label: 'Notes' },
  { href: '/drawings', label: 'Drawings' },
  { href: '/journey', label: 'Journey' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={styles.wrap}>
      <nav className={`${styles.pill} panel`} aria-label="Primary">
        <div className={styles.brandGroup}>
          <Link
            href="/"
            className={styles.brand}
            onClick={() => setOpen(false)}
          >
            <span className={styles.brandName}>
              <span className={styles.brandStudio}>Studio </span>Adam Rendo
            </span>
          </Link>
          <ThemeToggle />
        </div>

        <div className={styles.links}>
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={styles.link}
              data-snap-w
            >
              <span className={styles.linkNo} aria-hidden="true">{sheetFor(l.href).no}</span>
              {l.label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          className={styles.menuBtn}
          data-snap-w
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className={`${styles.sheet} panel`}>
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={styles.sheetLink}
              onClick={() => setOpen(false)}
            >
              <span className={styles.linkNo} aria-hidden="true">{sheetFor(l.href).no}</span>
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
