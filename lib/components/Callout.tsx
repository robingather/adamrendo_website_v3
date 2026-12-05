import styles from './Callout.module.css';

/**
 * A detail callout: the split circle an architect draws to say "detail 2, see
 * sheet P-01". Top half is the detail number, bottom half the sheet.
 */
export default function Callout({ n, sheet }: { n: string; sheet: string }) {
  return (
    <span className={styles.callout} aria-hidden="true">
      <span className={styles.n}>{n}</span>
      <span className={styles.sheet}>{sheet}</span>
    </span>
  );
}
