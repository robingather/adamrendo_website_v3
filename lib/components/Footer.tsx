import Link from 'next/link';
import Logo from './Logo';
import SheetName from './SheetName';
import FaIcon from './FaIcon';
import { CONNECT, externalProps } from '@/lib/connect';
import styles from './Footer.module.css';

/**
 * The footer is the sheet's title block: the ruled box in the bottom corner of
 * every architectural drawing that says what it is, who drew it, and when.
 */
export default function Footer() {
  /* build time, not visit time: the site is a static export */
  const year = new Date().getFullYear();
  const span = year > 2025 ? `2025-${year}` : '2025';

  return (
    <footer className={styles.footer}>
      <div className={styles.block}>
        <div className={`${styles.cell} ${styles.identity}`}>
          <span className={styles.label}>Company</span>
          <Link href="/" className={styles.studio}>
            <Logo className={styles.studioMark} />
            Studio Adam Rendo
          </Link>
          <p className={styles.blurb}>
            European indie developer making pretty things for the world to enjoy; focused, playful apps that accomplish their job in style.
          </p>
        </div>

        <nav className={`${styles.cell} ${styles.index}`} aria-label="Footer">
          <span className={styles.label}>Index</span>
          <Link href="/now">Now</Link>
          <Link href="/notes">Notes</Link>
          <Link href="/drawings">Drawings</Link>
          <Link href="/journey">Journey</Link>
        </nav>

        <div className={`${styles.cell} ${styles.sheetCell}`}>
          <span className={styles.label}>Sheet</span>
          <span className={styles.value}>
            <SheetName />
          </span>
        </div>

        <div className={styles.cell}>
          <span className={styles.label}>Connect</span>
          <span className={`${styles.value} ${styles.connect}`}>
            {CONNECT.map((c) => (
              <a key={c.label} href={c.href} aria-label={c.label} title={c.label} {...externalProps(c.href)}>
                <FaIcon icon={c.icon} className={styles.icon} />
              </a>
            ))}
          </span>
        </div>

        <div className={styles.cell}>
          <span className={styles.label}>Drawn by</span>
          <span className={styles.value}>A. Rendo</span>
        </div>

        <div className={styles.cell}>
          <span className={styles.label}>Date</span>
          <span className={styles.value}>{span}</span>
        </div>
      </div>

      <div className={styles.baseline}>
        <span>© {span} All rights reserved</span>
        <span className={styles.flourish}>a joy forever</span>
        <span className={styles.legal}>
          <Link href="/imprint">Imprint</Link>
          {' · '}
          <Link href="/privacy">Privacy</Link>
          {' · '}
          <Link href="/cookies">Cookies</Link>
        </span>
      </div>
    </footer>
  );
}
