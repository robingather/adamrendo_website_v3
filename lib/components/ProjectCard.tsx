import Image from 'next/image';
import type { Project } from '@/lib/types';
import ProjectSketch, { SketchIcon } from './ProjectSketch';
import SheetFold from './SheetFold';
import { ExternalIcon } from './icons';
import styles from './ProjectCard.module.css';

/* The media column is the right half of the fold, 504px on desktop; below 780px the card stacks and the media takes the
   full card width, which is wider. */
const MEDIA_SIZES = '(max-width: 780px) calc(100vw - 6rem), 504px';

/** the text half of the sheet: mark, name, kicker, tagline, body, links */
function Body({ project }: { project: Project }) {
  return (
    <div className={styles.body}>
      <div className={styles.head}>
        {project.sketch ? (
          <SketchIcon kind={project.sketch} />
        ) : (
          <Image
            src={project.logo}
            alt={project.name}
            width={48}
            height={48}
            sizes="48px"
            className={`${styles.logo} ${
              project.logoFit === 'contain' ? styles.logoContain : ''
            }`}
          />
        )}
        <div>
          <h3 className={styles.name}>{project.name}</h3>
          <div className={styles.kicker}>{project.kicker}</div>
        </div>
      </div>

      <p className={styles.tagline}>{project.tagline}</p>

      {project.body.map((para) => (
        <p key={para} className={styles.bodyText}>
          {para}
        </p>
      ))}

      <div className={styles.links}>
        {project.links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`ink-link ${styles.link}`}
          >
            {l.label}
            <ExternalIcon />
          </a>
        ))}
      </div>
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
      className={`${styles.card} ${styles[variant]}`}
      data-reveal
      data-snap
    >
      {/* the blueprint sheet itself: a rough-cut face (clipped) inside a
          shadow layer, so the shadow follows the cut edge and never falls on
          the text */}
      <span className={styles.paper} aria-hidden="true">
        <span className={styles.face} />
      </span>
      {/* the sheet arrives folded like a booklet: this is its left half,
          cover outside, and a copy of the text half inside that shows as it
          turns over */}
      <SheetFold front={<Body project={project} />}>
        {project.sketch && (
          <span className={styles.coverIcon}>
            <SketchIcon kind={project.sketch} />
          </span>
        )}
        <span className={styles.coverName}>{project.name}</span>
      </SheetFold>
      <Body project={project} />

      {project.sketch ? (
        <div className={styles.sketch}>
          <ProjectSketch kind={project.sketch} />
        </div>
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
