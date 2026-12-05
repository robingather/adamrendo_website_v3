import type { Metadata } from 'next';
import Link from 'next/link';
import RevealController from '@/lib/components/RevealController';
import JourneyNode from './JourneyNode';
import JourneyZoom from './JourneyZoom';
import { ArrowLeft, ArrowRight, ExternalIcon } from '@/lib/components/icons';
import { JOURNEY } from '@/content/journey';
import styles from './Journey.module.css';

export const dynamic = 'error';

export const metadata: Metadata = {
  title: 'Journey',
  description:
    'How Studio Adam Rendo got here: from a messy first commit in 2023 to Authorlytica today, one release at a time.',
  alternates: { canonical: '/journey/' },
};

export default function JourneyPage() {
  return (
    <div className={styles.wrap}>
      <RevealController />
      <JourneyZoom />

      <p className={styles.back}>
        <Link href="/">
          <ArrowLeft />
          Home
        </Link>
      </p>

      <header className={styles.head} data-reveal>
        <div>
          <div className="eyebrow">Journey</div>
          <h1 className={styles.pageTitle}>The story so far</h1>
        </div>
        <span className={styles.count}>2023 to now</span>
      </header>

      <p className={styles.lede}>
        Studio Adam Rendo is my business and passion. I realised building software is what I love to do, so I'm still showing up here every week to build. Here is the story.
      </p>

      <ol className={styles.list}>
        {(() => {
          // alternate left/right across non-era nodes only, so an era band
          // never doubles a side
          let nodeSeq = -1;
          return JOURNEY.map((node, i) => {
            if (node.kind !== 'era') nodeSeq += 1;
            return (
              <JourneyNode
                key={node.id}
                node={node}
                index={i}
                side={nodeSeq % 2 === 0 ? 'left' : 'right'}
              />
            );
          });
        })()}
      </ol>

      <div className={styles.close}>
        <a
          href="https://authorlytica.com"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.closePrimary}
          data-snap-w
        >
          Go to Authorlytica <ExternalIcon />
        </a>
        <Link href="/now" className={styles.closeSecondary} data-snap-w>
          What&apos;s happening now <ArrowRight />
        </Link>
      </div>
    </div>
  );
}
