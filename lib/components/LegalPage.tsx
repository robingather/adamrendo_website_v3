import type { ReactNode } from 'react';
import Link from 'next/link';
import RevealController from '@/lib/components/RevealController';
import { ArrowLeft } from './icons';
import styles from './LegalPage.module.css';

/** Shared shell for /imprint, /privacy, /cookies — golden-hour glass panel. */
export default function LegalPage({
  kicker,
  title,
  updated,
  children,
}: {
  kicker: string;
  title: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <article className={styles.wrap}>
      <RevealController />

      <p className={styles.back}>
        <Link href="/">
          <ArrowLeft />
          Home
        </Link>
      </p>

      <header className={styles.head} data-reveal>
        <div className="eyebrow">{kicker}</div>
        <h1 className={styles.title}>{title}</h1>
        {updated ? <p className={styles.updated}>Last updated: {updated}</p> : null}
      </header>

      <div className={`${styles.body} glass`} data-reveal>
        {children}
      </div>
    </article>
  );
}
