import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ProjectCard from '@/lib/components/ProjectCard';
import RevealController from '@/lib/components/RevealController';
import DrawingWaft from '@/lib/components/DrawingWaft';
import { PROJECTS } from '@/content/projects';
import {
  DRAWINGS,
  DRAWINGS_PAGE,
  DRAWINGS_PAGE_STYLE,
  drawingTilt,
} from '@/content/drawings';
import { NOW } from '@/content/now';
import { ArrowRight } from '@/lib/components/icons';
import Callout from '@/lib/components/Callout';
import HandNote from '@/lib/components/HandNote';
import HandArrow from '@/lib/components/HandArrow';
import Signature from '@/lib/components/Signature';
import Shaving from '@/lib/components/Shaving';
import HeroDrawing from './HeroDrawing';
import PostIt from './notes/PostIt';
import notesStyles from './notes/Notes.module.css';
import { allNotes } from '@/content/notes';
import { sheetFor } from '@/lib/sheets';
import styles from './Home.module.css';

export const dynamic = 'error';

/* `absolute` because the root template would otherwise render this as
   "... | Adam Rendo". The h1 is a Keats line, so the title carries the only
   descriptive text signal on the site's highest-authority page. */
export const metadata: Metadata = {
  title: { absolute: 'Adam Rendo: indie developer and charcoal artist' },
  alternates: { canonical: '/' },
};

/* the newest drawing that is not already the hero */
const LATEST_DRAWING =
  DRAWINGS.find((d) => d.title !== 'Wilt') ?? DRAWINGS[0];
/* the hero leads with the work, not the face: one drawing, large and loose on
   the graph paper (Adam's portrait is a small byline here, full size on
   /about) */
const HERO_DRAWING = DRAWINGS.find((d) => d.title === 'Wilt') ?? DRAWINGS[0];
// skip the first: it is already shown above as the latest drawing
const HOME_DRAWINGS = DRAWINGS.filter(
  (d) => d.title !== 'Wilt' && d !== LATEST_DRAWING
).slice(0, 4);
/* "And the drawings" matches /drawings: taped-up originals when that page is
   in its paper style (DRAWINGS_PAGE_STYLE), the cut-outs otherwise */
const ON_WALL = DRAWINGS_PAGE_STYLE === 'paper';
const GRID_DRAWINGS = ON_WALL
  ? HOME_DRAWINGS.map((d) => DRAWINGS_PAGE.find((p) => p.title === d.title) ?? d)
  : HOME_DRAWINGS;

/* Widest each image is ever drawn, from the breakpoints in Home.module.css.
   Note both grids are WIDER once they reflow to one column than they are on
   desktop, so the mobile clause is the larger of the two. */
const HERO_SIZES = '(max-width: 900px) 432px, 840px';
const LATEST_SIZES = '(max-width: 900px) calc(100vw - 2.5rem), 576px';
const THUMB_SIZES =
  '(max-width: 520px) calc(100vw - 5rem), (max-width: 900px) 45vw, 240px';

export default function HomePage() {
  /* the newest three, as post-its without their photos; the section is left
     out while there are no notes (drafts only show in `npm run dev`) */
  const notes = allNotes().slice(0, 3);
  return (
    <>
      <RevealController />
      <DrawingWaft />

      {/* hero */}
      <section className={styles.hero}>
        <div data-reveal>
          <h1 className={styles.headline}>
            A thing of beauty is <span>a joy forever</span>
          </h1>
          <p className={styles.intro}>
            I&rsquo;m Adam, an indie developer building software that's both useful and beautiful. As a hobby artist and writer I enjoy making things that delight. Feel free to have a look around or reach out.
          </p>
          {/* the byline: a small portrait beside the signature, written out
              stroke by stroke (.signature: two cells tall, 1800x410 ratio) */}
          <div className={styles.byline}>
            {/* the cut-out subject on a disc of diagonal hatching */}
            <span className={styles.bylinePhoto}>
              <Image
                src="/identity/pf_real_subject.webp"
                alt="Adam Rendo"
                width={759}
                height={759}
                sizes="48px"
              />
            </span>
            <Signature className={styles.signature} />
          </div>
        </div>

        {/* data-reveal sits on the drawing itself, not this wrapper: an
            animated wrapper would isolate the drawing's blend from the grid */}
        <div className={styles.heroPortrait}>
          <HeroDrawing drawing={HERO_DRAWING} sizes={HERO_SIZES} />
        </div>
        <Shaving n={3} className={styles.shaveHero} />
      </section>

      {/* work */}
      <section id="work" className={styles.section}>
        <Shaving n={1} className={styles.shaveWork} />
        <div className={styles.sectionHead} data-reveal>
          <Callout n="1" sheet={sheetFor('/').no} />
          <div className={styles.headText}>
            <h2>Things I&rsquo;ve made</h2>
            <span className="eyebrow">Stuff you can play with</span>
          </div>
        </div>
        <div className={styles.projectStack}>
          <ProjectCard project={PROJECTS[0]} variant="primary" />
          <ProjectCard project={PROJECTS[1]} variant="secondary" />
          <ProjectCard project={PROJECTS[2]} variant="secondary" />
        </div>
      </section>

      {/* now + latest drawing */}
      <section className={styles.section}>
        <Shaving n={2} className={styles.shaveNow} />
        <div className={styles.sectionHead} data-reveal>
          <Callout n="2" sheet={sheetFor('/now').no} />
          <div className={styles.headText}>
            <h2>What I&rsquo;m doing right now</h2>
            <Link href="/then" className={`ink-link ${styles.moreLink}`}>
              Dig up the past <ArrowRight />
            </Link>
          </div>
        </div>
        <div className={styles.twoUp}>
          <div className={`${styles.nowCard} panel`} data-reveal>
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
            <Link className={`ink-link ${styles.nowLink}`} href="/now">
              Read the whole page <ArrowRight />
            </Link>
          </div>

          <div
            className={`${styles.latestDrawing} ${
              LATEST_DRAWING.bare ? styles.latestBare : ''
            } vignette`}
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
            <HandNote text="latest drawing" className={styles.latestNote} />
            <HandArrow className={styles.latestArrow} delay={0.6} />
          </div>
        </div>
      </section>

      {/* drawings */}
      <section className={styles.section}>
        <Shaving n={4} className={styles.shaveStories} />
        <div className={styles.sectionHead} data-reveal>
          <Callout n="3" sheet={sheetFor('/drawings').no} />
          <div className={styles.headText}>
            <h2>And the drawings</h2>
            <Link href="/drawings" className={`ink-link ${styles.moreLink}`}>
              All of them <ArrowRight />
            </Link>
          </div>
        </div>
        <div className={`${styles.drawingGrid} ${ON_WALL ? styles.wall : ''}`}>
          {GRID_DRAWINGS.map((d) => (
            <div
              key={d.src}
              className={`${styles.dItem} ${d.bare ? styles.thumbBare : ''}`}
              style={{ '--hang': `${drawingTilt(d.title)}deg` } as CSSProperties}
              data-reveal
            >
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

      {/* notes */}
      {notes.length > 0 && (
        <section className={styles.section}>
          <div className={styles.sectionHead} data-reveal>
            <Callout n="4" sheet={sheetFor('/notes').no} />
            <div className={styles.headText}>
              <h2>And the notes</h2>
              <Link href="/notes" className={`ink-link ${styles.moreLink}`}>
                Read them all <ArrowRight />
              </Link>
            </div>
          </div>
          <ol className={notesStyles.board}>
            {notes.map((note, i) => (
              <PostIt key={note.slug} note={note} index={i} photo={false} heading="h3" />
            ))}
          </ol>
        </section>
      )}
    </>
  );
}
