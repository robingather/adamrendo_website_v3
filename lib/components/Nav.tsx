'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import { sheetFor } from '@/lib/sheets';
import styles from './Nav.module.css';

const LINKS = [
  { href: '/now', label: 'Now' },
  { href: '/notes', label: 'Notes' },
  { href: '/drawings', label: 'Drawings' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLElement>(null);

  /* the band above the strip repaints the graph paper: shift its layers by
     the wrap's offset from the page top, so its lines meet the page's */
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    let frame = 0;
    const sync = () => {
      frame = 0;
      const pageTop = wrap.getBoundingClientRect().top + window.scrollY;
      wrap.style.setProperty('--paper-y', `${-pageTop}px`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header ref={wrapRef} className={`${styles.wrap} paper-layers`}>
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
