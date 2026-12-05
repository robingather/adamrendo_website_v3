import type { ReactNode } from 'react';
import RevealController from '@/lib/components/RevealController';
import styles from './LegalPage.module.css';

/** Shared shell for /imprint, /privacy, /cookies: a ruled panel. */
export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <article className={styles.wrap}>
      <RevealController />


      <header className={styles.head} data-reveal>
        <h1 className={styles.title}>{title}</h1>
        {updated ? <p className={styles.updated}>Last updated: {updated}</p> : null}
      </header>

      <div className={`${styles.body} panel`} data-reveal>
        {children}
      </div>
    </article>
  );
}
