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
import { NowItems } from '@/lib/components/NowEntryView';
import { ArrowRight } from '@/lib/components/icons';
import Callout from '@/lib/components/Callout';
import Signature from '@/lib/components/Signature';
import Shaving from '@/lib/components/Shaving';
import HeroDrawing from './HeroDrawing';
import PostIt from './notes/PostIt';
import notesStyles from './notes/Notes.module.css';
import { allNotes } from '@/content/notes';
import { sheetFor } from '@/lib/sheets';
import JsonLd from '@/lib/components/JsonLd';
import { projectsGraph } from '@/lib/seo';
import styles from './Home.module.css';

export const dynamic = 'error';

/* `absolute` because the root template would otherwise render this as
   "... | Studio Adam Rendo". The h1 is a Keats line, so the title carries the
   only descriptive text signal on the site's highest-authority page. */
export const metadata: Metadata = {
  title: { absolute: 'Studio Adam Rendo: Designing Software for Humans' },
  alternates: { canonical: '/' },
};

/* the hero leads with the work, not the face: one drawing, large and loose on
   the graph paper (Adam's portrait is a small byline here, full size on
   /about) */
const HERO_DRAWING = DRAWINGS.find((d) => d.title === 'Wilt') ?? DRAWINGS[0];
const HOME_DRAWINGS = DRAWINGS.filter((d) => d.title !== 'Wilt').slice(0, 4);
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
const STILL_SIZES = '(max-width: 900px) calc(100vw - 2.5rem), 576px';
const THUMB_SIZES =
  '(max-width: 520px) calc(100vw - 5rem), (max-width: 900px) 45vw, 240px';

export default function HomePage() {
  /* the newest three, as post-its without their photos; the section is left
     out while there are no notes (drafts only show in `npm run dev`) */
  const notes = allNotes().slice(0, 3);
  const still = NOW.figure;
  return (
    <>
      <RevealController />
      <DrawingWaft />
      <JsonLd data={projectsGraph()} />

      {/* hero */}
      <section className={styles.hero}>
        <div data-reveal>
          {/* the Keats line says nothing about the page, so the heading opens
              with the studio's name for search engines and screen readers;
              sighted visitors see only the line */}
          <h1 className={styles.headline}>
            <span className="sr-only">Studio Adam Rendo: </span>
            A thing of beauty is <span>a joy forever</span>
          </h1>
          <p className={styles.intro}>
            Studio Adam Rendo is a design studio building software that&rsquo;s both useful and beautiful. It was founded by Adam to make things that delight. Have a look around or reach out.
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
            <h2>Made in the studio</h2>
          </div>
        </div>
        <div className={styles.projectStack}>
          <ProjectCard project={PROJECTS[0]} variant="primary" />
          <ProjectCard project={PROJECTS[1]} variant="secondary" />
          <ProjectCard project={PROJECTS[2]} variant="secondary" />
        </div>
      </section>

      {/* now + this month's still */}
      <section className={styles.section}>
        <Shaving n={2} className={styles.shaveNow} />
        <div className={styles.sectionHead} data-reveal>
          <Callout n="2" sheet={sheetFor('/now').no} />
          <div className={styles.headText}>
            <h2>What&rsquo;s happening right now</h2>
            <Link href="/then" className={`ink-link ${styles.moreLink}`}>
              What happened before <ArrowRight />
            </Link>
          </div>
        </div>
        <div className={styles.twoUp}>
          {/* the month's items as on /now: numbered ruled lines, no card */}
          <div className={styles.nowList} data-reveal>
            <NowItems items={NOW.items} />
            {/* on the still's caption line: the month, and the way to /now */}
            <div className={styles.nowFoot}>
              <span>{NOW.label}</span>
              <Link className={`ink-link ${styles.nowLink}`} href="/now">
                Read the whole page <ArrowRight />
              </Link>
            </div>
          </div>

          {/* the month's film still, framed and captioned as on /now */}
          {still && (
            <figure className={styles.still} data-reveal data-reveal-delay="120">
              <Image
                src={still.src}
                alt={still.alt}
                width={still.width}
                height={still.height}
                sizes={STILL_SIZES}
                className={`${styles.stillImg} ${still.cut ? styles.stillCut : ''}`}
                data-snap
              />
              <figcaption className={styles.stillCaption}>
                <span className={styles.stillNo}>Fig.</span> {still.caption}
              </figcaption>
            </figure>
          )}
        </div>
      </section>

      {/* drawings */}
      <section className={styles.section}>
        <Shaving n={4} className={styles.shaveStories} />
        <div className={styles.sectionHead} data-reveal>
          <Callout n="3" sheet={sheetFor('/drawings').no} />
          <div className={styles.headText}>
            <h2>Drawings</h2>
            <Link href="/drawings" className={`ink-link ${styles.moreLink}`}>
              View them all <ArrowRight />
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
              <h2>Notes</h2>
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
