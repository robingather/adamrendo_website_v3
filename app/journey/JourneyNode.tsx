import Image from 'next/image';
import type { JourneyNode as Node, JourneyMedia } from '@/lib/types';
import styles from './Journey.module.css';

const MEDIA_SIZES = '(max-width: 760px) calc(100vw - 3rem), 384px';

function Media({ media }: { media: JourneyMedia }) {
  return (
    <figure className={styles.figure}>
      <Image
        src={media.src}
        alt={media.alt}
        width={media.width}
        height={media.height}
        sizes={MEDIA_SIZES}
        className={styles.image}
        data-snap
        data-journey-zoom=""
        data-full={media.src}
      />
      {media.caption && (
        <figcaption className={styles.caption}>
          <span className={styles.figNo}>Fig.</span> {media.caption}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * One beat of the /journey spine. Server component: the whole page is static.
 * The left/right alternation and the spine itself are drawn by the parent
 * `<ol>` in Journey.module.css off `:nth-child` — this only picks the markup
 * for the node's `kind`.
 */
export default function JourneyNode({
  node,
  index,
  side,
}: {
  node: Node;
  /** raw position in JOURNEY, drives the reveal stagger */
  index: number;
  /** which side of the spine the entry sits on; ignored for era bands */
  side: 'left' | 'right';
}) {
  if (node.kind === 'era') {
    return (
      <li id={node.id} className={styles.era} data-reveal>
        <h2 className={styles.eraLabel}>{node.label}</h2>
        {node.note && <p className={styles.eraNote}>{node.note}</p>}
      </li>
    );
  }

  // stagger the reveal, capped so a long page does not accumulate visible lag
  const delay = Math.min(index * 45, 180);

  return (
    <li
      id={node.id}
      className={`${styles.node} ${side === 'right' ? styles.right : styles.left}`}
      data-reveal
      data-reveal-delay={delay}
    >
      <span className={styles.marker} aria-hidden="true" />
      <div className={styles.card}>
        {(node.date || node.kind === 'release') && (
          <div className={styles.meta}>
            {node.date && (
              <time className={styles.date} dateTime={node.iso}>
                {node.date}
              </time>
            )}
            {node.kind === 'release' && (
              <span className={styles.chip}>Beta {node.version}</span>
            )}
          </div>
        )}

        {node.kind === 'stat' ? (
          <>
            <p className={styles.statValue}>{node.value}</p>
            <p className={styles.statUnit}>{node.unit}</p>
            {node.body.map((p, i) => (
              <p key={i} className={styles.body}>
                {p}
              </p>
            ))}
          </>
        ) : (
          <>
            <h3 className={styles.title}>{node.title}</h3>
            {node.body.map((p, i) => (
              <p key={i} className={styles.body}>
                {p}
              </p>
            ))}
            {node.media && <Media media={node.media} />}
          </>
        )}
      </div>
    </li>
  );
}
