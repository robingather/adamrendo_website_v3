import Link from 'next/link';
import { ArrowRight } from '@/lib/components/icons';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <div className={styles.wrap}>
      <h1 className={styles.title}>Nothing here</h1>
      <p className={styles.text}>
        That page doesn&rsquo;t exist, or it moved, or it's just very good at hiding.
      </p>
      <Link href="/" className={`ink-link ${styles.link}`}>
        Go back home <ArrowRight />
      </Link>
    </div>
  );
}
