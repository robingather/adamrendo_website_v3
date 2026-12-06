import type { Metadata } from 'next';
import Link from 'next/link';
import RevealController from '@/lib/components/RevealController';
import { ARCHIVE, nowCode } from '@/content/now';
import { ArrowRight } from '@/lib/components/icons';
import styles from './Then.module.css';

export const dynamic = 'error';

export const metadata: Metadata = {
  title: 'Then',
  description: 'The Now archive: what Adam was doing, month by month.',
  alternates: { canonical: '/then/' },
};

export default function ThenIndexPage() {
  return (
    <div className={styles.wrap}>
      <RevealController />

      <header className={styles.head} data-reveal>
        <h1 className={styles.title}>Then</h1>
      </header>
      <p className={styles.lede}>
        An archive of monthly updates; what I&rsquo;ve done over the years.
      </p>

      <ul className={styles.list}>
        {ARCHIVE.map((entry) => (
          <li key={entry.period} data-reveal>
            <Link href={`/then/${entry.period}`} className={`${styles.row} panel`}>
              <span className={styles.no}>{nowCode(entry)}</span>
              <span className={styles.rowLabel}>{entry.label}</span>
              <span className={styles.rowFirst}>
                {entry.items[0]
                  .map((seg) => (typeof seg === 'string' ? seg : seg.text))
                  .join('')}
              </span>
              <span className={styles.rowArrow}>
                <ArrowRight />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
