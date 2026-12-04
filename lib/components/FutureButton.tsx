'use client';

import { useState } from 'react';
import { ArrowRight } from './icons';
import styles from './FutureButton.module.css';

/**
 * Sits where "a joy forever" used to, in the Now page footer. Styled like the
 * month pills (.prev / .navBtn). Press it and the pill puffs into the air, then
 * the answer fades in: there is no future page to show.
 */
export default function FutureButton() {
  const [phase, setPhase] = useState<'idle' | 'poofing' | 'gone'>('idle');

  if (phase === 'gone') {
    return <span className={styles.reveal}>I guess we can&rsquo;t</span>;
  }

  const poofing = phase === 'poofing';

  return (
    <button
      type="button"
      // drop `glass` while poofing: animating transform/filter on a
      // backdrop-filter element re-blurs the atmosphere every frame and flashes
      // the page when its layer is torn down
      className={`${styles.btn} ${poofing ? styles.poof : 'glass'}`}
      onClick={() => {
        if (phase !== 'idle') return;
        const reduce = window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches;
        setPhase(reduce ? 'gone' : 'poofing');
      }}
      onAnimationEnd={() => setPhase('gone')}
    >
      See the Future <ArrowRight />
    </button>
  );
}
