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
          <a
            key={i}
            href={seg.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            {seg.text}
          </a>
        )
      )}
    </>
  );
}

export default function NowEntryView({
  entry,
  reveal = true,
}: {
  entry: NowEntry;
  /** gate the card behind the scroll-reveal animation (off for in-place swaps) */
  reveal?: boolean;
}) {
  const { figure } = entry;
  return (
    <div
      className={`${styles.card} glass`}
      {...(reveal ? { 'data-reveal': '' } : {})}
    >
      <ul className={styles.list}>
        {entry.items.map((item, i) => (
          <li key={i} className={styles.item}>
            <span className={styles.dot} aria-hidden="true" />
            <span>
              <Segments item={item} />
            </span>
          </li>
        ))}
      </ul>

      {figure && (
        <figure className={styles.figure}>
          <Image
            src={figure.src}
            alt={figure.alt}
            width={figure.width}
            height={figure.height}
            /* .wrap on /now and /then caps at 900px and .card pads inside it,
               with no breakpoint that narrows it further */
            sizes="min(800px, calc(100vw - 3rem))"
            className={styles.image}
            priority
          />
          <figcaption className={styles.caption}>{figure.caption}</figcaption>
        </figure>
      )}
    </div>
  );
}
