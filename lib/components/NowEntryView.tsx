import Image from 'next/image';
import type { NowEntry } from '@/lib/types';
import styles from './NowEntryView.module.css';

function Segments({ item }: { item: NowEntry['items'][number] }) {
  return (
    <>
      {item.map((seg, i) =>
        typeof seg === 'string' ? (
          <span key={i}>{seg}</span>
        ) : (
          <a key={i} href={seg.href} target="_blank" rel="noopener noreferrer" className={styles.link}>
            {seg.text}
          </a>
        )
      )}
    </>
  );
}

/* A month's items as numbered ruled lines. Also used by the home page's
   Now section, so both read the same. */
export function NowItems({ items }: { items: NowEntry['items'] }) {
  return (
    <ol className={styles.items}>
      {items.map((item, n) => (
        <li key={n} data-snap>
          <span className={styles.no}>{String(n + 1).padStart(2, '0')}</span>
          <span className={styles.text}>
            <Segments item={item} />
          </span>
        </li>
      ))}
    </ol>
  );
}

/* One Now month, straight on the sheet: the items as numbered ruled lines,
   then the still on its diagonal hatching with a mono caption under it. */
export default function NowEntryView({
  entry,
  reveal = true,
}: {
  entry: NowEntry;
  /** gate the entry behind the scroll-reveal animation (off for in-place swaps) */
  reveal?: boolean;
}) {
  const { figure } = entry;
  return (
    <div {...(reveal ? { 'data-reveal': '' } : {})} data-snap>
      <NowItems items={entry.items} />

      {figure && (
        <figure className={styles.figure}>
          <Image
            src={figure.src}
            alt={figure.alt}
            width={figure.width}
            height={figure.height}
            /* .wrap on /now and /then caps at 864px */
            sizes="min(864px, calc(100vw - 3rem))"
            className={`${styles.image} ${figure.cut ? styles.cut : ''}`}
            data-snap
            priority
          />
          <figcaption className={styles.caption}>
            <span className={styles.no}>Fig.</span> {figure.caption}
          </figcaption>
        </figure>
      )}
    </div>
  );
}
