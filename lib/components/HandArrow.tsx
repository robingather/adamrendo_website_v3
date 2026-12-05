'use client';

import { useRef, useState } from 'react';
import { useWhenShown } from '@/lib/hooks/useWhenShown';
import styles from './HandArrow.module.css';

/**
 * A pen arrow drawn onto the sheet in the accent ink: one curved stroke, then
 * the two strokes of the head. Drawn once when it scrolls into view (after
 * the block around it has inked in, plus `delay` seconds); shown finished
 * under reduced motion. Points down and to the right; place, size and turn it
 * with `className`.
 */
export default function HandArrow({
  className,
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const [start, setStart] = useState<number | null>(null);
  useWhenShown(ref, (wait) => setStart(wait + delay));

  return (
    <svg
      ref={ref}
      className={`${styles.arrow} ${start !== null ? styles.drawn : ''} ${
        className ?? ''
      }`}
      style={{ '--start': `${start ?? 0}s` } as React.CSSProperties}
      viewBox="0 0 120 90"
      aria-hidden="true"
    >
      {/* a quick hand curve: out, then dropping toward the target */}
      <path
        className={styles.shaft}
        pathLength={1}
        d="M4 8 C 38 2, 74 10, 90 34 S 104 70, 108 82"
      />
      <path
        className={styles.head}
        pathLength={1}
        d="M94 70 L 108 83 L 114 64"
      />
    </svg>
  );
}
