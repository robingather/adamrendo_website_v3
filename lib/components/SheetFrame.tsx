import styles from './SheetFrame.module.css';

const COLS = ['A', 'B', 'C', 'D', 'E', 'F'];
const ROWS = ['1', '2', '3', '4'];

/**
 * The drawing-sheet border: a frame round the whole page, with the
 * zone letters along the top and zone numbers down the side, the way a real
 * sheet is gridded for reference. Decorative only; its lines sit on the grid
 * (see SheetFrame.module.css). Hidden on small screens,
 * where the margin it needs would eat the gutter.
 */
export default function SheetFrame() {
  return (
    <div className={styles.frame} aria-hidden="true">
      <div className={styles.top}>
        {COLS.map((c) => (
          <span key={c}>{c}</span>
        ))}
      </div>
      <div className={styles.side}>
        {ROWS.map((r) => (
          <span key={r}>{r}</span>
        ))}
      </div>
      <span className={`${styles.corner} ${styles.tl}`} />
      <span className={`${styles.corner} ${styles.tr}`} />
      <span className={`${styles.corner} ${styles.bl}`} />
      <span className={`${styles.corner} ${styles.br}`} />
    </div>
  );
}
