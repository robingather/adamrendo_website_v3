import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import RevealController from '@/lib/components/RevealController';
import Logo from '@/lib/components/Logo';
import PortraitHotspots from './PortraitHotspots';
import { currentMain } from '@/content/now';
import { ArrowRight } from '@/lib/components/icons';
import { sheetFor } from '@/lib/sheets';
import base from '../About.module.css';
import styles from './AboutDraft.module.css';
import { PROJECTS } from '@/content/projects';

export const dynamic = 'error';

/* DRAFT: a second take on /about, presented as a drawing sheet instead of a
   column of prose. Not linked, not in the sitemap, not indexed. The long
   story below the sheet is copied from app/about/page.tsx; if this version
   wins, move it over and delete this folder. */
export const metadata: Metadata = {
  title: 'About (draft)',
  robots: { index: false, follow: false },
};

/* "A short history" as a ruled line in two rows of three: the first row's
   line turns down at its right end and comes back to start the second */
const HISTORY = [
  {
    when: 'Age 11',
    what: 'A friend shows me Scratch. I click blocks of code together into about thirty little programs.',
  },
  {
    when: 'Middle school',
    what: 'GameMaker, and my first real language. My biggest game had a server that told friends when a new version was out.',
  },
  {
    when: 'High school',
    what: 'Java in Eclipse: little games, simulations, and AI tools from before the LLMs.',
  },
  {
    when: 'University',
    what: 'A game in pure Java and OpenGL, documented on YouTube. Fun, until it became too much and I let it go.',
  },
  {
    when: '2019',
    what: 'I start a writing tracker. Like most of my projects then, it goes into the archive.',
  },
  {
    when: '2025',
    what: 'Several things end at once, so I finish what I started: the old game, an Android app, a studio, and Authorlytica.',
  },
];

/* the studio's particulars, set out like a drawing's title block */
const STUDIO = [
  { label: 'Founded', value: '2025' },
  { label: 'Based in', value: 'Europe' },
  /* the same number as on /imprint */
  { label: 'KvK number', value: '88236196' },
  /* bottom row. Countries reached is by hand: the countries Umami has seen
     visitors from, across the studio's sites (119 on 2026-12-05). It is not
     added to Authorlytica's 67 countries of verified users, since those
     largely overlap. Apps shipped is read from the content. */
  { label: 'People', value: 'One' },
  { label: 'Countries reached', value: '119' },
  { label: 'Apps shipped', value: String(PROJECTS.length) },
];

/* what the studio has made, as a register of works */
const WORKS = [
  { name: 'Authorlytica', kind: 'Writing tracker, web app', href: 'https://authorlytica.com' },
  { name: 'Museum timer', kind: 'Focus timer, web app', href: 'https://timer.adamrendo.com' },
  {
    name: 'Celestial Sounds',
    kind: 'Sleeping aid, Android app',
    href: 'https://play.google.com/store/apps/details?id=com.rgather.celestialsounds.free',
  },
  { name: 'Drawings', kind: 'Graphite and charcoal on paper', href: '/drawings' },
];

/* the studio's tenets (its design principles), T-01.., set out like the
   register of works */
const PRINCIPLES = [
  /* in order of priority: when two conflict, the higher one wins */
  {
    name: 'Respect',
    text: 'Respect the user: their time, their intelligence, and their taste. Be honest.',
  },
  {
    name: 'Clarity',
    text: 'Curate the best way to display anything; complexity is human, simplicity is divine.',
  },
  {
    name: 'Layering',
    text: 'Depth is accessible through simplicity; start with abstract, dig down to concrete.',
  },
  {
    name: 'Belief',
    text: 'Inspire users to greatness; give them hope; and celebrate their achievements.',
  },
  {
    name: 'Beauty',
    text: 'Make it beautiful, down to the details no one asked for.',
  },
  {
    name: 'Dynamism',
    text: "Let the product talk and react to users as if it's always one step ahead.",
  },
  {
    name: 'Whimsy',
    text: 'Take the user on a seriously deep journey, then at bottom tell a little joke.',
  },
];

export default function AboutDraftPage() {
  return (
    <article className={base.wrap}>
      <RevealController />

      {/* part 1: the studio, an entity of its own */}
      <header className={styles.head} data-reveal data-snap>
        <h1 className={base.title}>Studio Adam Rendo</h1>
        <p className={base.lede}>
          A studio in Europe that makes software. Solid tools with a human design, and details that delight.
        </p>
      </header>

      <dl className={styles.spec} data-reveal data-snap>
        {/* the firm's mark, in its own cell down the left of the block */}
        <div className={styles.specLogo}>
          <Logo className={styles.specMark} />
        </div>
        {STUDIO.map((row) => (
          <div key={row.label} className={styles.specCell}>
            <dt>{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>

      {/* what the studio has made */}
      <section className={styles.block} data-reveal data-snap>
        <h2 className={styles.blockTitle}>Register of works</h2>
        <ol className={styles.works}>
          {WORKS.map((w, i) => {
            const external = w.href.startsWith('http');
            return (
              <li key={w.name} data-snap>
                <span className={styles.workNo}>W-{String(i + 1).padStart(2, '0')}</span>
                {external ? (
                  <a href={w.href} target="_blank" rel="noopener noreferrer" className={styles.workName}>
                    {w.name}
                  </a>
                ) : (
                  <Link href={w.href} className={styles.workName}>
                    {w.name}
                  </Link>
                )}
                <span className={styles.workKind}>{w.kind}</span>
              </li>
            );
          })}
        </ol>
      </section>

      {/* why the studio exists, straight on the sheet */}
      <section className={styles.block} data-reveal data-snap>
        <h2 className={styles.blockTitle}>A thing of beauty</h2>
        <div className={styles.prose}>
          <p>
            Keats wrote that line in 1818 as the beginning of his epic poem
            Endymion, a story about questing across earth, sea, and even the
            underworld in pursuit of an ideal beauty.
          </p>
          <p>
            I adopted Keats&apos; line for my studio, because just like Keats I
            think that with all the terribleness in the world, we are healed
            through exposure to beauty, and great meaning is to be found in its
            pursuit.
          </p>
          <p>
            Most software is built as a tool. It serves its purpose, remaining as
            neutral as possible. It has no character, no story beyond LinkedIn,
            and no color except for corporate white-blue. I try to make things
            with character, with stories, and with color: a solid functional
            tool, with a human design, and details that delight.
          </p>
        </div>
      </section>

      {/* the tenets, ruled like the register of works */}
      <section className={styles.block} data-reveal data-snap>
        <h2 className={styles.blockTitle}>Design Tenets</h2>
        <ol className={`${styles.works} ${styles.principles}`}>
          {PRINCIPLES.map((p, i) => (
            <li key={p.name} data-snap>
              <span className={styles.workNo}>T-{String(i + 1).padStart(2, '0')}</span>
              <span className={styles.workName}>{p.name}</span>
              <span className={styles.principleText}>{p.text}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* part 2: the person behind it */}
      <header className={styles.partHead} data-reveal data-snap>
        <h2 className={styles.blockTitle}>The person behind it</h2>
        <p className={base.lede}>
          I&apos;m Adam, a European software developer. My favorite thing to
          do is to take something from nothing to finished, whether it&apos;s
          an app or a drawing. Click on the items if you'd like to know something in particular.
        </p>
      </header>

      {/* the portrait, with square buttons beside it that open facts */}
      <figure className={styles.elevation} data-reveal data-snap>
        <div className={styles.portraitWrap}>
          <div className={styles.portrait}>
            <Image
              src="/identity/pf_real_subject.webp"
              alt="Adam Rendo"
              width={759}
              height={759}
              sizes="288px"
              className={base.portraitImg}
              priority
            />
          </div>
        </div>
        <PortraitHotspots main={currentMain()} />
      </figure>

      {/* a short history, ruled as one line over two rows */}
      <section className={styles.block} data-reveal data-snap>
        <h2 className={styles.blockTitle}>A short personal history</h2>
        <div className={styles.history}>
          {[HISTORY.slice(0, 3), HISTORY.slice(3)].map((row, r) => (
            <ol
              key={r}
              start={r * 3 + 1}
              className={`${styles.timeline} ${r === 0 ? styles.rowFirst : styles.rowLast}`}
            >
              {row.map((h) => (
                <li key={h.when}>
                  <span className={styles.when}>{h.when}</span>
                  <span className={styles.what}>{h.what}</span>
                </li>
              ))}
            </ol>
          ))}
        </div>
      </section>

      {/* the way on: the full story, or a message */}
      <section className={styles.block} data-reveal data-snap>
        <h2 className={styles.blockTitle}>What&apos;s Next?</h2>
        <div className={styles.prose}>
          <p>
            You&apos;ve met the studio and the person behind it. To see how it
            all came together, follow the journey from the first sketch. And if
            something here struck a chord, a city, a game, a record, tell me
            about it.
          </p>
        </div>
        {/* a strip like the header's: ruled cells, each with its sheet no. */}
        <nav className={styles.nextActions} aria-label="What next">
          <Link href="/journey" className={styles.nextLink} data-snap-w>
            <span className={styles.nextNo}>{sheetFor('/journey').no}</span>
            See the journey <ArrowRight />
          </Link>
          <Link href="/contact" className={styles.nextLink} data-snap-w>
            <span className={styles.nextNo}>{sheetFor('/contact').no}</span>
            Contact me <ArrowRight />
          </Link>
        </nav>
      </section>
    </article>
  );
}
