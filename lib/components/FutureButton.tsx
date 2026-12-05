'use client';

import { useState } from 'react';
import { ArrowRight } from './icons';
import { nextNowCode } from '@/content/now';
import styles from './FutureButton.module.css';

/**
 * Sits in the Now page footer, styled like the month pills (.prev /
 * .navBtn). The answer is already written on the page underneath it; press
 * the button and it hops up, then drops away, showing what was behind it: there is no future page to show.
 */
export default function FutureButton() {
  const [phase, setPhase] = useState<'idle' | 'falling' | 'gone'>('idle');
  const idle = phase === 'idle';

  return (
    <span className={styles.slot}>
      {/* the answer, written on the page under the button all along */}
      <span className={styles.reveal} aria-hidden={idle}>
        I guess we can&rsquo;t
      </span>
      {/* once fallen it stays in the cell, invisible, so the cell keeps its
          width and the answer does not shift */}
      <button
        type="button"
        className={`${styles.btn} ${phase === 'falling' ? styles.fall : ''} ${
          phase === 'gone' ? styles.gone : ''
        } panel`}
        tabIndex={idle ? undefined : -1}
        aria-hidden={idle ? undefined : true}
        data-snap-w
        onClick={() => {
          if (!idle) return;
          const reduce = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
          ).matches;
          setPhase(reduce ? 'gone' : 'falling');
        }}
        onAnimationEnd={() => setPhase('gone')}
      >
        <span className={styles.no}>{nextNowCode()}</span>
        See the Future <ArrowRight />
      </button>
    </span>
  );
}
