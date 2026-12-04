import Link from 'next/link';
import { ArrowRight } from '@/lib/components/icons';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <div className={styles.wrap}>
      <div className="eyebrow">404</div>
      <h1 className={styles.title}>Nothing here</h1>
      <p className={styles.text}>
        That page doesn&rsquo;t exist, or it moved. The front door is still open.
      </p>
      <Link href="/" className={styles.link}>
        Back home <ArrowRight />
      </Link>
    </div>
  );
}
