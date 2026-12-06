import type { Metadata } from 'next';
import Link from 'next/link';
import RevealController from '@/lib/components/RevealController';
import JourneyNode from './JourneyNode';
import JourneyZoom from './JourneyZoom';
import { ArrowRight, ExternalIcon } from '@/lib/components/icons';
import { JOURNEY } from '@/content/journey';
import { sheetFor } from '@/lib/sheets';
import base from '../about/About.module.css';
import sheet from '../about/AboutSheet.module.css';
import styles from './Journey.module.css';

export const dynamic = 'error';

export const metadata: Metadata = {
  title: 'Journey',
  description:
    'How Studio Adam Rendo got here: from a messy first commit in 2023 to Authorlytica today, one release at a time.',
  alternates: { canonical: '/journey/' },
};

/* alternate left/right across non-era nodes only, so an era band never
   doubles a side */
const SIDES: ('left' | 'right')[] = (() => {
  let seq = -1;
  return JOURNEY.map((node) => {
    if (node.kind !== 'era') seq += 1;
    return seq % 2 === 0 ? 'left' : 'right';
  });
})();

export default function JourneyPage() {
  return (
    <div className={styles.wrap}>
      <RevealController />
      <JourneyZoom />


      <header className={styles.head} data-reveal>
        <h1 className={base.title}>The story so far</h1>
      </header>

      <p className={base.lede}>
        Studio Adam Rendo is my business and passion. I realised building software is what I love to do, so I&apos;m still showing up here every week to build. Here is the story.
      </p>

      <ol className={styles.list}>
        {JOURNEY.map((node, i) => (
          <JourneyNode key={node.id} node={node} index={i} side={SIDES[i]} />
        ))}
      </ol>

      {/* the way on, in the header strip's style like /about's close */}
      <nav className={`${sheet.nextActions} ${styles.close}`} aria-label="What next">
        <a
          href="https://authorlytica.com"
          target="_blank"
          rel="noopener noreferrer"
          className={sheet.nextLink}
          data-snap-w
        >
          Go to Authorlytica <ExternalIcon />
        </a>
        <Link href="/now" className={sheet.nextLink} data-snap-w>
          <span className={sheet.nextNo}>{sheetFor('/now').no}</span>
          What&apos;s happening now <ArrowRight />
        </Link>
      </nav>
    </div>
  );
}
