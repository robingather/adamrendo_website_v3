import type { Metadata } from 'next';
import RevealController from '@/lib/components/RevealController';
import DrawingWaft from '@/lib/components/DrawingWaft';
import DrawingTile from './DrawingTile';
import { DRAWINGS } from '@/content/drawings';
import { sheetFor } from '@/lib/sheets';
import styles from './Drawings.module.css';

const SHEET = sheetFor('/drawings');

export const dynamic = 'error';

export const metadata: Metadata = {
  title: 'Drawings',
  description:
    'Sketches and portraits and other pieces of graphite or charcoal on paper.',
  alternates: { canonical: '/drawings/' },
};

export default function DrawingsPage() {
  return (
    <div className={styles.wrap}>
      <RevealController />
      <DrawingWaft />

      <header className={styles.head} data-reveal>
        <div className="eyebrow">
          Sheet {SHEET.no} / {DRAWINGS.length} plates
        </div>
        <h1 className={styles.title}>Drawings</h1>
        <p className={styles.lede}>
          Sketches and portraits and other pieces of graphite or charcoal on paper.
        </p>
      </header>

      {/* the first row is above the fold and holds the LCP, so those three opt
          out of next/image's default lazy loading */}
      <div className={styles.masonry}>
        {DRAWINGS.map((d, i) => (
          <DrawingTile key={d.src} drawing={d} number={i + 1} priority={i < 3} />
        ))}
      </div>
    </div>
  );
}
