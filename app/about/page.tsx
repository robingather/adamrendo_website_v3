import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import RevealController from '@/lib/components/RevealController';
import Logo from '@/lib/components/Logo';
import PortraitHotspots from './PortraitHotspots';
import { currentMain } from '@/content/now';
import { ArrowRight } from '@/lib/components/icons';
import { sheetFor } from '@/lib/sheets';
import base from './About.module.css';
import styles from './AboutSheet.module.css';
import { PROJECTS } from '@/content/projects';
import JsonLd from '@/lib/components/JsonLd';
import { aboutGraph } from '@/lib/seo';

export const dynamic = 'error';

/* /about as a drawing sheet: the studio first (title block, register of
   works, why it exists, its tenets), then the person behind it. */
export const metadata: Metadata = {
  title: 'About',
  description:
    'Studio Adam Rendo: a one-person studio in Europe that designs software, and the person behind it.',
  alternates: { canonical: '/about/' },
};

/* "A short history" as the sheet's revision table: one lettered revision
   per stage, oldest first, like the revisions block on a drawing */
const HISTORY = [
  {
    when: '2011',
    what: 'A friend on the playground shows me Scratch by MIT. I click blocks of code together into about thirty little programs.',
  },
  {
    when: '2014',
    what: 'I start making games in GameMaker. My biggest game, made at 15, has a server that tells friends when a new version is out.',
  },
  {
    when: '2016',
    what: 'I\'m coding straight Java in Eclipse to make a symbolic tic-tac-toe opponent, and later a Snake player powered by genetic algorithms.',
  },
  {
    when: '2018',
    what: 'I start a BSc in Artificial Intelligence. On the side: a game engine in pure Java and OpenGL, documented on YouTube, with worlds generated from Perlin noise.',
  },
  {
    when: '2019',
    what: 'I write my first novel draft during NaNoWriMo and start a writing tracker to keep count. Like most of my projects then, it goes into the archive.',
  },
  {
    when: '2020',
    what: 'My first app in the Play Store: a sleeping aid for Android. It reaches 1,000+ downloads and a 4.8 star rating.',
  },
  {
    when: '2023',
    what: 'After freelancing as a data analytics consultant, I start working professionally as a software engineer, and finish an MSc in Data Science and Entrepreneurship the next year.',
  },
  {
    when: '2025',
    what: 'Everywhere I look, AI slop pours out and the world grows uglier. I want to make beautiful things, by a person and for people, so I start studying design and found the studio.',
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

/* what the studio has reached, as a register like the works: the
   milestone, then the app and the month it was crossed on the right. One
   row per milestone, oldest first; a new round number (1,000 writers,
   10,000,000 words) is a new row at the bottom. */
const ACHIEVEMENTS = [
  { text: 'The first 10 writers', app: 'Authorlytica', date: 'Nov 2025' },
  { text: '100 writers', app: 'Authorlytica', date: 'Jan 2026' },
  { text: '1,000,000 words tracked', app: 'Authorlytica', date: 'Feb 2026' },
  /* month from memory: confirm in the Authorlytica data before launch */
  { text: '100 writing projects completed', app: 'Authorlytica', date: 'Nov 2026' },
];

/* what the studio has made, as a register of works */
const WORKS = [
  /* oldest first, like the achievements. released: the month the studio
     put it out (Authorlytica's first public
     beta; Celestial Sounds' relaunch, its first Play Store release was 2020) */
  {
    name: 'Celestial Sounds',
    kind: 'Sleeping aid, Android app',
    released: 'Aug 2025',
    href: 'https://play.google.com/store/apps/details?id=com.rgather.celestialsounds.free',
  },
  { name: 'Authorlytica', kind: 'Writing tracker, web app', released: 'Sep 2025', href: 'https://authorlytica.com' },
  { name: 'Museum timer', kind: 'Focus timer, web app', released: 'Nov 2026', href: 'https://timer.adamrendo.com' },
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

export default function AboutPage() {
  return (
    <article className={base.wrap}>
      <RevealController />
      <JsonLd data={aboutGraph()} />

      {/* part 1: the studio, an entity of its own */}
      <header className={styles.head} data-reveal data-snap>
        <h1 className={base.title}>Studio Adam Rendo</h1>
        <p className={base.lede}>
          A studio in Europe that designs software. Solid tools with a human design, and details that delight.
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
        <h2 className={styles.blockTitle}>Works</h2>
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
                <span className={styles.workKind}>
                  {w.kind} · {w.released}
                </span>
              </li>
            );
          })}
        </ol>
      </section>

      {/* what the studio has reached, ruled like the works */}
      <section className={styles.block} data-reveal data-snap>
        <h2 className={styles.blockTitle}>Studio Achievements</h2>
        <ol className={styles.works}>
          {ACHIEVEMENTS.map((a, i) => (
            <li key={a.text} data-snap>
              <span className={styles.workNo}>A-{String(i + 1).padStart(2, '0')}</span>
              <span className={styles.workName}>{a.text}</span>
              <span className={styles.workKind}>
                {a.app}, {a.date}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* why the studio exists, straight on the sheet */}
      <section className={styles.block} data-reveal data-snap>
        <h2 className={styles.blockTitle}>A Thing of Beauty is a Joy Forever</h2>
        <div className={styles.prose}>
          <p>
            Keats wrote that line in 1818 as the beginning of his epic poem
            Endymion, a story about questing across earth, sea, and even the
            underworld in pursuit of an ideal beauty.
          </p>
          <p>
            This line became the Studio&apos;s motto. Like Keats, it holds that
            in a world with so much that is terrible, beauty heals the people
            who meet it, and that the pursuit of beauty gives great meaning.
          </p>
          <p>
            Most software is built as a tool. It serves its purpose and stays
            as neutral as possible: no character, no story beyond LinkedIn,
            and little color. Studio Adam Rendo makes things with character,
            with stories, and with flair: solid, functional tools with a human
            design and details that delight.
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
        <h2 className={styles.blockTitle}>The Person</h2>
        <div className={styles.prose}>
          <p>
            I&apos;m Adam, a European software designer. My favorite thing to
            do is to take something from nothing to finished, whether it&apos;s
            an app or a drawing. Click on the items if you&apos;d like to know something in particular.
          </p>
        </div>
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

      {/* a short history, as the drawing's revision table */}
      <section className={styles.block} data-reveal data-snap>
        <h2 className={styles.blockTitle}>A Short Personal History</h2>
        <table className={styles.revisions}>
          <thead>
            <tr>
              <th scope="col">Rev</th>
              <th scope="col">Year</th>
              <th scope="col">Description</th>
            </tr>
          </thead>
          <tbody>
            {HISTORY.map((h, i) => (
              <tr key={h.when} data-snap>
                <td className={styles.rev}>{String.fromCharCode(65 + i)}</td>
                <td className={styles.when}>{h.when}</td>
                <td className={styles.what}>{h.what}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* the way on: the full story, or a message */}
      <section className={styles.block} data-reveal data-snap>
        <h2 className={styles.blockTitle}>What&apos;s Next?</h2>
        <div className={styles.prose}>
          <p>
            You&apos;ve met the studio and the person behind it. To follow the
            work as it happens, read the notes: releases, redesigns, and what's
            worth reading and watching. And if something here struck a chord and you want to reach out, don&rsquo;t hesitate to get in touch.
          </p>
        </div>
        {/* a strip like the header's: ruled cells, each with its sheet no. */}
        <nav className={styles.nextActions} aria-label="What next">
          <Link href="/notes" className={styles.nextLink} data-snap-w>
            <span className={styles.nextNo}>{sheetFor('/notes').no}</span>
            Read the notes <ArrowRight />
          </Link>
          <Link href="/contact" className={styles.nextLink} data-snap-w>
            <span className={styles.nextNo}>{sheetFor('/contact').no}</span>
            Get in contact <ArrowRight />
          </Link>
        </nav>
      </section>
    </article>
  );
}
