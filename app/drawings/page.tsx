import type { Metadata } from 'next';
import RevealController from '@/lib/components/RevealController';
import DrawingWaft from '@/lib/components/DrawingWaft';
import JsonLd from '@/lib/components/JsonLd';
import { drawingsGraph } from '@/lib/seo';
import DrawingTile from './DrawingTile';
import { DRAWINGS_PAGE, DRAWINGS_PAGE_STYLE } from '@/content/drawings';
import styles from './Drawings.module.css';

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
      <JsonLd data={drawingsGraph()} />

      <header className={styles.head} data-reveal>
        <h1 className={styles.title}>Drawings</h1>
        <p className={styles.lede}>
          Sketches and portraits and other pieces of graphite or charcoal on paper.
        </p>
      </header>

      {/* the first row is above the fold and holds the LCP, so those three opt
          out of next/image's default lazy loading */}
      <div
        className={`${styles.masonry} ${
          DRAWINGS_PAGE_STYLE === 'paper' ? styles.wall : ''
        }`}
      >
        {/* shown newest first; each caption carries drawingCode(), numbered
            oldest first (D-01), so a new drawing gets the next number */}
        {DRAWINGS_PAGE.map((d, i) => (
          <DrawingTile key={d.src} drawing={d} priority={i < 3} />
        ))}
      </div>
    </div>
  );
}
