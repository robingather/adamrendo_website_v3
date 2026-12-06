import type { Metadata } from 'next';
import RevealController from '@/lib/components/RevealController';
import AmsterdamStatus from '@/lib/components/AmsterdamStatus';
import AmsterdamZone from '@/lib/components/AmsterdamZone';
import { ArrowRight } from '@/lib/components/icons';
import FaIcon from '@/lib/components/FaIcon';
import { SOCIALS, externalProps } from '@/lib/connect';
import base from '../about/About.module.css';
import sheet from '../about/AboutSheet.module.css';
import styles from './Contact.module.css';

export const dynamic = 'error';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'How to reach Adam Rendo, what he is open to, and roughly how long a reply takes.',
  alternates: { canonical: '/contact/' },
};

const EMAIL = 'hello@adamrendo.com';

/* what a message can be about, set out like the About page's registers */
const OPEN_TO = [
  'Feedback on anything I’ve made',
  'Connecting with developers, creators, and others working in the sector',
  'Business inquiries and partnerships',
  'Offers to collaborate or work together',
];

/* /contact as a drawing sheet like /about: no panel, ruled headings, the
   text straight on the paper */
export default function ContactPage() {
  return (
    <article className={base.wrap}>
      <RevealController />

      <header className={sheet.head} data-reveal data-snap>
        <h1 className={base.title}>Contact</h1>
      </header>

      <section className={sheet.block} data-reveal data-snap>
        <h2 className={sheet.blockTitle}>Ways to reach out</h2>
        <div className={sheet.prose}>
          <p>
            I try to respond as soon as possible, but with a full-time job and
            other responsibilities it could take up to a week.
          </p>
        </div>
        <div className={sheet.nextActions}>
          <a href={`mailto:${EMAIL}`} className={sheet.nextLink} data-snap-w>
            <span className={styles.mail}>{EMAIL}</span> <ArrowRight />
          </a>
          {SOCIALS.map((c) => (
            <a
              key={c.label}
              href={c.href}
              aria-label={c.label}
              title={c.label}
              className={`${sheet.nextLink} ${styles.social}`}
              {...externalProps(c.href)}
            >
              <FaIcon icon={c.icon} className={styles.socialIcon} />
            </a>
          ))}
        </div>
      </section>

      <section className={sheet.block} data-reveal data-snap>
        <h2 className={sheet.blockTitle}>Why&rsquo;s to reach out</h2>
        <ol className={`${sheet.works} ${styles.openTo}`}>
          {OPEN_TO.map((text, i) => (
            <li key={text} data-snap>
              <span className={sheet.workNo}>C-{String(i + 1).padStart(2, '0')}</span>
              <span className={styles.openText}>{text}</span>
            </li>
          ))}
        </ol>
        <div className={`${sheet.prose} ${styles.after}`}>
          <p>
            I&rsquo;m not hiring at the moment, so please don&rsquo;t send
            resumes or portfolios. Please don&rsquo;t send advertisements for
            technical services or solutions either.
          </p>
        </div>
      </section>

      <section className={sheet.block} data-reveal data-snap>
        <h2 className={sheet.blockTitle}>Where I am</h2>
        <div className={sheet.prose}>
          <AmsterdamZone />
          <AmsterdamStatus />
        </div>
      </section>
    </article>
  );
}
