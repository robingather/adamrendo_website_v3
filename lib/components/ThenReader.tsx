'use client';

import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import NowEntryView from './NowEntryView';
import { restoreAnchor, saveAnchor } from '@/lib/navAnchor';
import { ArrowRight, ArrowLeft } from './icons';
import { ENTRIES, entryByPeriod, nowCode } from '@/content/now';
import styles from '@/app/then/Then.module.css';

const LIVE = ENTRIES[0].period;

function periodFromPath(path: string): string | null {
  const m = path.match(/\/then\/(\d{6})/);
  return m ? m[1] : null;
}

/** Warm the browser cache for a figure so a step shows its image immediately. */
function preloadImage(src: string | undefined) {
  if (!src || typeof window === 'undefined') return;
  const img = new window.Image();
  img.src = src;
}

/**
 * Client-side reader for the Now archive. The static /then/[period] pages still
 * exist for deep links and crawlers; once this hydrates, the prev/next controls
 * swap the entry in place (no route re-mount, no reveal gate) and keep the URL,
 * title, and back/forward history in sync.
 */
export default function ThenReader({ initialPeriod }: { initialPeriod: string }) {
  const router = useRouter();
  const [period, setPeriod] = useState(initialPeriod);

  const entry = entryByPeriod(period) ?? ENTRIES[0];
  const idx = ENTRIES.findIndex((e) => e.period === entry.period);
  const newer = ENTRIES[idx - 1]; // more recent month
  const older = ENTRIES[idx + 1]; // further back

  // Preload the figures on either side of the current entry.
  useEffect(() => {
    preloadImage(newer?.figure?.src);
    preloadImage(older?.figure?.src);
  }, [newer?.figure?.src, older?.figure?.src]);

  // Keep the tab title current across in-place steps.
  useEffect(() => {
    document.title = `Then: ${entry.label} | Studio Adam Rendo`;
  }, [entry.label]);

  // Follow browser back/forward between visited months.
  useEffect(() => {
    const onPop = () => {
      const p = periodFromPath(window.location.pathname);
      if (p && p !== LIVE && entryByPeriod(p)) setPeriod(p);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // arriving (from Now) or after an in-place step: keep the reader's place,
  // the pressed button back under the pointer (lib/navAnchor)
  useLayoutEffect(() => restoreAnchor(), [period]);

  const go = useCallback(
    (next: string | undefined, button: Element) => {
      if (!next) return;
      saveAnchor(button);
      if (next === LIVE) {
        router.push('/now', { scroll: false });
        return;
      }
      setPeriod(next);
      window.history.pushState(null, '', `/then/${next}/`);
    },
    [router]
  );

  return (
    <div className={styles.wrap}>
      <header className={styles.head} data-anchor="head">
        <h1 className={styles.title}>{entry.label}</h1>
        <Link href="/then" className={`ink-link ${styles.pastLink}`}>
          Explore the past <ArrowRight />
        </Link>
      </header>
      <div className={styles.ledeRow}>
        <p className={styles.lede}>What I&apos;ve done in the past, that month.</p>
        <p className={`eyebrow ${styles.tag}`}>
          <span className={styles.tagNo}>{nowCode(entry)}</span> {entry.label}
        </p>
      </div>

      <div key={entry.period} className={styles.swap}>
        <NowEntryView entry={entry} reveal={false} />
      </div>

      <nav className={styles.entryNav} data-anchor="foot">
        {older ? (
          <a
            className={`${styles.navBtn} panel`}
            data-snap-w
            href={`/then/${older.period}/`}
            onClick={(e) => {
              e.preventDefault();
              go(older.period, e.currentTarget);
            }}
          >
            <ArrowLeft />
            <span className={styles.no}>{nowCode(older)}</span>
            {older.label}
          </a>
        ) : (
          <span />
        )}

        {newer ? (
          <a
            className={`${styles.navBtn} panel`}
            data-snap-w
            href={idx - 1 === 0 ? '/now/' : `/then/${newer.period}/`}
            onClick={(e) => {
              e.preventDefault();
              go(newer.period, e.currentTarget);
            }}
          >
            <span className={styles.no}>{nowCode(newer)}</span>
            {idx - 1 === 0 ? 'Now' : newer.label} <ArrowRight />
          </a>
        ) : (
          <span />
        )}
      </nav>
    </div>
  );
}
