import Image from 'next/image';
import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.identity}>
          {/* <Image
            src="/identity/favicon_v2.webp"
            alt="Adam Rendo"
            width={72}
            height={72}
            className={styles.avatar}
          /> */}
          <div>
            <Link href="/" className={styles.studio}>
              Studio Adam Rendo
            </Link>
            <p className={styles.blurb}>
              European indie developer making pretty things for the world to enjoy; focused, playful apps that accomplish their job in style.
            </p>
          </div>
        </div>

        <nav className={styles.links} aria-label="Footer">
          <Link href="/now">Now</Link>
          <Link href="/drawings">Drawings</Link>
          <Link href="/journey">Journey</Link>
        </nav>
      </div>

      <div className={styles.baseline}>
        <span>© 2025-{year} Adam Rendo</span>
        <span className={styles.flourish}>a joy forever</span>
        <span className={styles.legal}>
          <Link href="/imprint">Imprint</Link>
          {' · '}
          <Link href="/privacy">Privacy</Link>
          {' · '}
          <Link href="/cookies">Cookies</Link>
        </span>
      </div>
    </footer >
  );
}
