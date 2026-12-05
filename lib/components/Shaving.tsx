import Image from 'next/image';
import styles from './Shaving.module.css';

/* Pencil shavings cut from a licensed iStock photo (1339623906) by
   scripts/cut-shavings.py: 1 is a cluster of overlapping curls, 2-4 are
   single shavings. Intrinsic sizes, for next/image. */
const SHAVINGS = {
  1: { w: 600, h: 597 },
  2: { w: 406, h: 368 },
  3: { w: 358, h: 315 },
  4: { w: 303, h: 329 },
} as const;

/**
 * One pencil shaving lying on the paper, purely decorative. Place it with a
 * className that sets `left`/`right`, `top`, `width` and `--turn`; it sits
 * behind the content of its positioned parent and only shows where there is
 * margin to spare (see Shaving.module.css).
 */
export default function Shaving({
  n,
  className,
}: {
  n: keyof typeof SHAVINGS;
  className?: string;
}) {
  const { w, h } = SHAVINGS[n];
  return (
    <Image
      src={`/shavings/shaving-${n}.webp`}
      alt=""
      aria-hidden="true"
      width={w}
      height={h}
      sizes="240px"
      loading="lazy"
      className={`${styles.shaving} ${className ?? ''}`}
    />
  );
}
