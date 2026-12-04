import type { Metadata } from 'next';
import Link from 'next/link';
import NowEntryView from '@/lib/components/NowEntryView';
import FutureButton from '@/lib/components/FutureButton';
import PrefetchRoutes from '@/lib/components/PrefetchRoutes';
import RevealController from '@/lib/components/RevealController';
import { NOW, ARCHIVE } from '@/content/now';
import { ArrowRight, ArrowLeft } from '@/lib/components/icons';
import styles from './Now.module.css';

export const dynamic = 'error';

export const metadata: Metadata = {
  title: 'Now',
  description: `What Adam is doing in ${NOW.label}. Five sentences, once a month.`,
  alternates: { canonical: '/now/' },
};

export default function NowPage() {
  const previous = ARCHIVE[0];

  return (
    <div className={styles.wrap}>
      {/* the most likely next click from here is "← Then"; warm its route
          (ThenReader ships a client bundle) and its figure image up front */}
      {previous && (
        <>
          <PrefetchRoutes hrefs={[`/then/${previous.period}`, '/then']} />
          {previous.figure && (
            <link rel="prefetch" as="image" href={previous.figure.src} />
          )}
        </>
      )}
      <RevealController />

      <header className={styles.head} data-reveal>
        <h1 className={styles.title}>Now</h1>
        <span className="eyebrow">Updated {NOW.label}</span>
        {previous && (
          <Link
            className={`${styles.headPrev} ${styles.prev} glass`}
            href={`/then/${previous.period}`}
          >
            <ArrowLeft />
            {previous.label}
          </Link>
        )}
      </header>
      <p className={styles.lede}>
        What I'm doing right now, this month.
      </p>

      <NowEntryView entry={NOW} />

      <nav className={styles.foot} data-reveal>
        {previous ? (
          <Link
            className={`${styles.footPrev} ${styles.prev} glass`}
            href={`/then/${previous.period}`}
          >
            <ArrowLeft />
            {previous.label}
          </Link>
        ) : (
          <span />
        )}
        <FutureButton />
      </nav>
    </div>
  );
}
