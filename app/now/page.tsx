import type { Metadata } from 'next';
import { AnchorLink, RestoreAnchor } from '@/lib/components/AnchorLink';
import NowEntryView from '@/lib/components/NowEntryView';
import FutureButton from '@/lib/components/FutureButton';
import PrefetchRoutes from '@/lib/components/PrefetchRoutes';
import RevealController from '@/lib/components/RevealController';
import { NOW, ARCHIVE, nowCode } from '@/content/now';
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
      <RestoreAnchor />

      <header className={styles.head} data-reveal data-anchor="head">
        <h1 className={styles.title}>Now</h1>
        <span className="eyebrow">
          <span className={styles.no}>{nowCode(NOW)}</span> Updated {NOW.label}
        </span>
        {previous && (
          <AnchorLink
            className={`${styles.headPrev} ${styles.prev} panel`}
            data-snap-w
            href={`/then/${previous.period}`}
          >
            <ArrowLeft />
            <span className={styles.no}>{nowCode(previous)}</span>
            {previous.label}
          </AnchorLink>
        )}
      </header>
      <p className={styles.lede}>
        What I'm doing right now, this month.
      </p>

      <NowEntryView entry={NOW} />

      <nav className={styles.foot} data-reveal data-anchor="foot">
        {previous ? (
          <AnchorLink
            className={`${styles.footPrev} ${styles.prev} panel`}
            data-snap-w
            href={`/then/${previous.period}`}
          >
            <ArrowLeft />
            <span className={styles.no}>{nowCode(previous)}</span>
            {previous.label}
          </AnchorLink>
        ) : (
          <span />
        )}
        <FutureButton />
      </nav>
    </div>
  );
}
