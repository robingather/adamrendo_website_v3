import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ProjectCard from '@/lib/components/ProjectCard';
import RevealController from '@/lib/components/RevealController';
import DrawingWaft from '@/lib/components/DrawingWaft';
import { PROJECTS } from '@/content/projects';
import { DRAWINGS } from '@/content/drawings';
import { NOW } from '@/content/now';
import { ArrowRight } from '@/lib/components/icons';
import styles from './Home.module.css';

export const dynamic = 'error';

/* `absolute` because the root template would otherwise render this as
   "... | Adam Rendo". The h1 is a Keats line, so the title carries the only
   descriptive text signal on the site's highest-authority page. */
export const metadata: Metadata = {
  title: { absolute: 'Adam Rendo: indie developer and charcoal artist' },
  alternates: { canonical: '/' },
};

const LATEST_DRAWING = DRAWINGS[0];
// skip the first: it is already shown above as the latest drawing
const HOME_DRAWINGS = DRAWINGS.slice(1, 5);

/* Widest each image is ever drawn, from the breakpoints in Home.module.css.
   Note both grids are WIDER once they reflow to one column than they are on
   desktop, so the mobile clause is the larger of the two. */
const PORTRAIT_SIZES = '(max-width: 900px) 420px, 460px';
const LATEST_SIZES = '(max-width: 900px) calc(100vw - 2.75rem), 565px';
const THUMB_SIZES =
  '(max-width: 520px) calc(100vw - 2.75rem), (max-width: 900px) 45vw, 272px';

export default function HomePage() {
  return (
    <>
      <RevealController />
      <DrawingWaft />

      {/* hero */}
      <section className={styles.hero}>
        <div className={styles.heroText} data-reveal>
          <div className="eyebrow">Keats, 1818</div>
          <h1 className={styles.headline}>
            A thing of beauty is a <em>joy forever</em>
          </h1>
          <p className={styles.intro}>
            I&rsquo;m Adam, an indie developer building software that's both useful and beautiful. As a hobby artist and writer I enjoy making things that delight. Feel free to have a look around or reach out.
          </p>
          {/* intrinsic 1800x410. The old 200x65 declared a 3.08 ratio against
              the asset's real 4.39, and .signature sets width with height:auto,
              so the reserved box shrank on load and jolted the hero. */}
          <Image
            src="/identity/signature_black_thick.webp"
            alt="Adam Rendo signature"
            width={1800}
            height={410}
            sizes="215px"
            priority
            className={styles.signature}
          />
        </div>

        <div className={styles.heroPortrait} data-reveal data-reveal-delay="120">
          <div className={styles.portraitGlow} aria-hidden="true" />
          {/* no `priority`: decorative ghost behind the portrait, preloading it
              made it compete with the real subject. Both tints live in the DOM;
              CSS shows the rose one in light, the neutral one in dark. */}
          <Image
            src="/identity/pf_real_peach.webp"
            alt=""
            aria-hidden="true"
            width={759}
            height={759}
            sizes={PORTRAIT_SIZES}
            className={`${styles.portraitGhost} ${styles.portraitGhostLight}`}
          />
          <Image
            src="/identity/pf_real_peach_night.webp"
            alt=""
            aria-hidden="true"
            width={759}
            height={759}
            sizes={PORTRAIT_SIZES}
            className={`${styles.portraitGhost} ${styles.portraitGhostDark}`}
          />
          <div className={styles.portraitGrain} aria-hidden="true" />
          <Image
            src="/identity/pf_real_subject.webp"
            alt="Adam Rendo"
            width={759}
            height={759}
            sizes={PORTRAIT_SIZES}
            priority
            className={styles.portraitSubject}
          />
          <div className={`${styles.seat} glass`}>Welcome to the studio</div>
        </div>
      </section>

      {/* work */}
      <section id="work" className={styles.section}>
        <div className={styles.sectionHead} data-reveal>
          <h2>Things I&rsquo;ve made</h2>
          <span className="eyebrow">Stuff you can play with</span>
        </div>
        <div className={styles.projectStack}>
          <ProjectCard project={PROJECTS[0]} variant="primary" />
          <ProjectCard project={PROJECTS[1]} variant="secondary" />
          <ProjectCard project={PROJECTS[2]} variant="secondary" />
        </div>
      </section>

      {/* now + latest drawing */}
      <section className={styles.section}>
        <div className={styles.sectionHead} data-reveal>
          <h2>What I&rsquo;m doing right now</h2>
          <Link href="/then" className={styles.moreLink}>
            Dig up the past <ArrowRight />
          </Link>
        </div>
        <div className={styles.twoUp}>
          <div className={`${styles.nowCard} glass`} data-reveal>
            <div className={styles.nowCardHead}>
              <span className="eyebrow">{NOW.label}</span>
            </div>
            <ul className={styles.nowMini}>
              {NOW.items.slice(0, 4).map((item, i) => (
                <li key={i}>
                  {item
                    .map((seg) =>
                      typeof seg === 'string' ? seg : seg.text
                    )
                    .join('')}
                </li>
              ))}
            </ul>
            <Link className={styles.nowLink} href="/now">
              Read the whole page <ArrowRight />
            </Link>
          </div>

          <div
            className={`${styles.latestDrawing} vignette`}
            data-reveal
            data-reveal-delay="120"
          >
            <Image
              src={LATEST_DRAWING.src}
              alt={LATEST_DRAWING.alt}
              width={LATEST_DRAWING.width}
              height={LATEST_DRAWING.height}
              sizes={LATEST_SIZES}
              className={styles.latestImg}
            />
            <div className={styles.latestTint} aria-hidden="true" />
            <div className={styles.latestLabel}>Latest drawing</div>
          </div>
        </div>
      </section>

      {/* drawings */}
      <section className={styles.section}>
        <div className={styles.sectionHead} data-reveal>
          <h2>And the drawings</h2>
          <Link href="/drawings" className={styles.moreLink}>
            All of them <ArrowRight />
          </Link>
        </div>
        <div className={styles.drawingGrid}>
          {HOME_DRAWINGS.map((d) => (
            <div key={d.src} className={styles.dItem} data-reveal>
              <div className={`${styles.drawingThumb} vignette`} data-waft>
                <Image
                  src={d.src}
                  alt={d.alt}
                  width={d.width}
                  height={d.height}
                  sizes={THUMB_SIZES}
                  data-full={d.src}
                  className={styles.drawingThumbImg}
                />
                <span className={styles.drawingThumbTint} aria-hidden="true" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
