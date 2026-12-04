import Image from 'next/image';
import type { Project, ProjectComposition } from '@/lib/types';
import { ExternalIcon } from './icons';
import styles from './ProjectCard.module.css';

/* The media column is 2fr of a 3fr/2fr card inside the 1180px section, so about
   450px on desktop; below 780px the card stacks and the media takes the full
   card width, which is wider. */
const MEDIA_SIZES = '(max-width: 780px) calc(100vw - 6rem), 460px';

function CompositionMedia({ composition }: { composition: ProjectComposition }) {
  const layerClass = {
    stack: styles.stackCard,
    scatter: styles.scatterCard,
    relics: styles.relic,
  }[composition.kind];

  return (
    <div className={`${styles.composition} ${styles[composition.kind]}`}>
      {composition.backdrop && (
        <Image
          src={composition.backdrop.src}
          alt=""
          aria-hidden
          width={composition.backdrop.width}
          height={composition.backdrop.height}
          sizes={MEDIA_SIZES}
          className={styles.backdrop}
        />
      )}
      {composition.layers.map((layer) => (
        <Image
          key={layer.src}
          src={layer.src}
          alt={layer.alt}
          width={layer.width}
          height={layer.height}
          /* each card is 55-60% of the composition box */
          sizes={MEDIA_SIZES}
          className={layerClass}
        />
      ))}
    </div>
  );
}

export default function ProjectCard({
  project,
  variant = 'primary',
}: {
  project: Project;
  variant?: 'primary' | 'secondary';
}) {
  return (
    <article
      className={`${styles.card} ${styles[variant]} glass`}
      data-reveal
    >
      <div className={styles.body}>
        <div className={styles.head}>
          <Image
            src={project.logo}
            alt={project.name}
            width={56}
            height={56}
            sizes="56px"
            className={`${styles.logo} ${
              project.logoFit === 'contain' ? styles.logoContain : ''
            }`}
          />
          <div>
            <h3 className={styles.name}>{project.name}</h3>
            <div className={styles.kicker}>{project.kicker}</div>
          </div>
        </div>

        <p className={styles.tagline}>{project.tagline}</p>

        <div className={styles.links}>
          {project.links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className={i === 0 ? styles.linkPrimary : styles.linkGhost}
            >
              {l.label}
              <ExternalIcon />
            </a>
          ))}
        </div>
      </div>

      {project.composition ? (
        <CompositionMedia composition={project.composition} />
      ) : (
        <div className={styles.media}>
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={640}
            height={variant === 'primary' ? 400 : 300}
            sizes={MEDIA_SIZES}
            className={styles.image}
          />
        </div>
      )}
    </article>
  );
}
