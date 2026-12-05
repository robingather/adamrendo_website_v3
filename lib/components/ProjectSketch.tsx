'use client';

import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import styles from './ProjectSketch.module.css';

import type { SketchKind } from '@/lib/types';

export type { SketchKind };

/* ---------- drawing helpers (viewBox units, 480 x 480) ---------- */

type Pt = [number, number];

/** a construction line: faint, ruled long past what it measures */
const C = (a: Pt, b: Pt) => (
  <line className={styles.c} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />
);

/** a fine line */
const F = (d: string) => <path className={styles.f} d={d} />;

/** a main contour */
const M = (d: string) => <path className={styles.m} d={d} />;

/** hatching: `n` short parallel strokes, start points stepping by `step`,
    each stroke running along `dir` */
function hatch(start: Pt, step: Pt, dir: Pt, n: number): ReactNode[] {
  return Array.from({ length: n }, (_, k) => {
    const x = start[0] + step[0] * k;
    const y = start[1] + step[1] * k;
    return (
      <line
        key={`${x}-${y}`}
        className={styles.h}
        x1={x}
        y1={y}
        x2={x + dir[0]}
        y2={y + dir[1]}
      />
    );
  });
}

/** a dimension line between two points, with the slashed ticks of a
    drafting hand at both ends */
function dim(a: Pt, b: Pt): ReactNode {
  const tick = (p: Pt) => `M${p[0] - 5} ${p[1] + 5} L${p[0] + 5} ${p[1] - 5}`;
  return (
    <>
      <line className={styles.f} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />
      <path className={styles.f} d={`${tick(a)} ${tick(b)}`} />
    </>
  );
}

/** a handwritten note, with an optional leader line to what it is about.
    Each line of text is its own <text>, so they can be written in turn. */
function note(
  lines: string[],
  at: Pt,
  leader?: [Pt, Pt],
  rotate = 0
): ReactNode {
  return (
    <g
      className={styles.note}
      transform={rotate ? `rotate(${rotate} ${at[0]} ${at[1]})` : undefined}
    >
      {leader && (
        <line
          className={styles.leader}
          transform={rotate ? `rotate(${-rotate} ${at[0]} ${at[1]})` : undefined}
          x1={leader[0][0]}
          y1={leader[0][1]}
          x2={leader[1][0]}
          y2={leader[1][1]}
        />
      )}
      {lines.map((l, i) => (
        <text key={l} x={at[0]} y={at[1] + i * 22}>
          {l}
        </text>
      ))}
    </g>
  );
}

/* ---------- the three sketches ---------- */

/** Authorlytica: a fountain-pen nib writing a chart of daily words; its
    tip starts the trend line over the bars */
function Nib() {
  return {
    lines: (
      <>
        {C([160, 30], [160, 462])}
        {C([60, 118], [250, 118])}
        {C([60, 172], [240, 172])}
        {C([30, 440], [470, 440])}
        {C([200, 260], [470, 260])}
        {C([114, 103], [165, 436])}
        {C([206, 103], [155, 436])}

        {M('M134 118 L134 62 L186 62 L186 118')}
        {M('M160 402 C146 360 120 300 116 252 C113 214 120 190 126 172 L126 118 L194 118 L194 172 C200 190 207 214 204 252 C200 300 174 360 160 402 Z')}
        {M('M126 172 L194 172')}
        {F('M126 140 L194 140')}
        {M('M160 402 L160 262')}
        <circle className={styles.m} cx={160} cy={252} r={9} />
        {F('M136 180 C134 222 142 300 157 380')}
        {F('M184 180 C186 222 178 300 163 380')}
        {F('M142 205 Q160 191 178 205')}
        {hatch([120, 186], [0.4, 12], [9, -9], 12)}
        {hatch([136, 70], [0, 10], [10, -6], 5)}

        {M('M206 440 L206 226')}
        {F('M200 400 L206 400 M200 360 L206 360 M200 320 L206 320 M200 280 L206 280 M200 240 L206 240')}
        {M('M216 440 L216 370 L242 370 L242 440')}
        {M('M256 440 L256 330 L282 330 L282 440')}
        {M('M296 440 L296 350 L322 350 L322 440')}
        {M('M336 440 L336 290 L362 290 L362 440')}
        {M('M376 440 L376 320 L402 320 L402 440')}
        {M('M416 440 L416 260 L442 260 L442 440')}
        {M('M178 394 C196 382 213 367 229 360 L269 320 L309 340 L349 280 L389 310 L429 250')}
        <circle className={styles.f} cx={269} cy={320} r={3} />
        <circle className={styles.f} cx={349} cy={280} r={3} />
        <circle className={styles.f} cx={429} cy={250} r={3} />
        {hatch([418, 270], [0, 12], [22, -8], 14)}
        {hatch([338, 300], [0, 12], [22, -8], 11)}

        {dim([462, 260], [462, 440])}
      </>
    ),
    notes: (
      <>
        {note(['streaks & graphs'], [270, 206], [[322, 214], [346, 276]])}
        {note(['write a little', 'every day'], [4, 196], [[78, 214], [116, 236]])}
        {note(['400+ writers,', '4M+ words'], [22, 464])}
        {note(['one day of words'], [478, 428], undefined, -90)}
      </>
    ),
  };
}

/** Museum timer: a candelabra lit for a session, a portrait, the moon */
function Candelabra() {
  return {
    lines: (
      <>
        {C([200, 30], [200, 466])}
        {C([40, 430], [290, 430])}
        {C([100, 232], [300, 232])}
        {C([290, 214], [440, 214])}
        {C([240, 110], [400, 110])}
        {C([300, 400], [300, 200])}

        {M('M160 430 Q200 410 240 430')}
        {M('M170 430 L165 442 L235 442 L230 430')}
        {M('M196 412 L196 220 M204 412 L204 220')}
        <ellipse className={styles.m} cx={200} cy={330} rx={12} ry={7} />
        <ellipse className={styles.f} cx={200} cy={282} rx={10} ry={6} />
        {M('M200 262 C170 262 140 258 140 236 M200 262 C230 262 260 258 260 236')}
        {F('M200 268 C168 268 134 262 134 238 M200 268 C232 268 266 262 266 238')}
        <ellipse className={styles.m} cx={140} cy={234} rx={14} ry={5} />
        <ellipse className={styles.m} cx={200} cy={216} rx={14} ry={5} />
        <ellipse className={styles.m} cx={260} cy={234} rx={14} ry={5} />

        {M('M132 232 L132 162 L148 162 L148 232')}
        {M('M192 214 L192 130 L208 130 L208 214')}
        {M('M252 232 L252 152 L268 152 L268 232')}
        {F('M148 176 Q151 184 148 190 M208 146 Q211 154 208 162')}
        {M('M140 160 C132 148 136 136 140 124 C144 136 148 148 140 160')}
        {M('M200 128 C192 116 196 104 200 90 C204 104 208 116 200 128')}
        {M('M260 150 C252 138 256 126 260 114 C264 126 268 138 260 150')}
        {F('M200 74 L200 62 M178 88 L170 80 M222 88 L230 80 M184 104 L174 104 M216 104 L226 104')}
        {hatch([144, 168], [0, 9], [3, 0], 7)}
        {hatch([204, 136], [0, 9], [3, 0], 8)}
        {hatch([264, 158], [0, 9], [3, 0], 8)}

        <g transform="rotate(4 360 300)">
          {M('M300 220 L420 220 L420 380 L300 380 Z')}
          {F('M312 232 L408 232 L408 368 L312 368 Z')}
          <ellipse className={styles.m} cx={360} cy={284} rx={18} ry={22} />
          {M('M326 368 C330 330 390 330 394 368')}
          {hatch([314, 244], [0, 14], [16, -10], 9)}
        </g>

        <circle className={styles.m} cx={318} cy={110} r={32} />
        <circle className={styles.f} cx={309} cy={102} r={6} />
        <circle className={styles.f} cx={328} cy={122} r={4} />
        {hatch([330, 90], [3, 7], [-4, 8], 6)}

        {dim([104, 124], [104, 232])}
      </>
    ),
    notes: (
      <>
        {/* above the left candle, pointing down at the middle flame, so the
            leader crosses nothing */}
        {note(['light the', 'candles'], [62, 48], [[146, 62], [170, 90]])}
        {note(['15 minutes'], [92, 222], undefined, -90)}
        {note(['dynamic', 'moonphase'], [358, 160], [[344, 128], [364, 146]])}
        {note(['every candle unlocks', 'new looks'], [262, 420])}
      </>
    ),
  };
}

/** Celestial Sounds: a moon, a ringed planet on its orbits, sound waves */
function Orbits() {
  return {
    lines: (
      <>
        {C([30, 280], [450, 280])}
        {C([300, 40], [300, 466])}
        {C([70, 430], [450, 130])}
        {C([60, 150], [240, 150])}

        <ellipse className={styles.f} cx={300} cy={280} rx={152} ry={60} transform="rotate(-18 300 280)" />
        <ellipse className={styles.f} cx={300} cy={280} rx={112} ry={42} transform="rotate(-18 300 280)" />
        <circle className={styles.m} cx={300} cy={280} r={46} />
        <ellipse className={styles.m} cx={300} cy={280} rx={84} ry={18} transform="rotate(-18 300 280)" />
        {F('M260 262 Q300 250 342 266 M256 292 Q300 302 344 296')}
        {hatch([312, 300], [5, -3], [-6, 14], 6)}
        <circle className={styles.m} cx={437} cy={232} r={10} />

        {M('M150 96 A56 56 0 1 0 150 204 A44 44 0 1 1 150 96 Z')}
        {hatch([104, 120], [0, 10], [10, 4], 7)}
        {F('M200 130 Q212 150 200 170 M214 118 Q232 150 214 182 M228 106 Q252 150 228 194')}

        {F('M80 74 L80 86 M74 80 L86 80')}
        {F('M246 84 L246 96 M240 90 L252 90')}
        {F('M424 64 L424 76 M418 70 L430 70')}
        {F('M58 300 L58 312 M52 306 L64 306')}
        {F('M418 412 L418 424 M412 418 L424 418')}

        {dim([254, 352], [346, 352])}
      </>
    ),
    notes: (
      <>
        {note(['hand-made', 'soundscapes'], [262, 104], [[256, 112], [232, 134]])}
        {note(['minimal, space-themed'], [222, 384])}
        {note(['1,000+ downloads,', '4.5 stars'], [34, 438])}
      </>
    ),
  };
}

const SKETCHES = { nib: Nib, candelabra: Candelabra, orbits: Orbits };

/* drawing-in pace, s: each stroke starts STROKE_GAP after the last and takes
   STROKE_TIME (both mirrored in ProjectSketch.module.css); a leader line
   takes LEADER_TIME, handwriting WRITE_PER_CHAR a letter, then a short lift */
const STROKE_GAP = 0.022;
/* how long a sheet takes to unfold (ProjectCard.module.css transitions), s */
const OPEN_TIME = 1.1;
const STROKE_TIME = 0.45;
const LEADER_TIME = 0.25;
const WRITE_PER_CHAR = 0.035;
const NOTE_GAP = 0.08;

/* ---------- the small marks beside each project's name ----------
   The same subjects as the big sketches, drawn on a 48 x 48 cell. */

/* the projects' own logos, redrawn in the sketch hand: Authorlytica's 2027
   nib (traced from Authorlytica/Branding/2027 Logo/icon.svg, 187 x 260),
   Museum timer's three candles on their shelf, Celestial Sounds' ringed
   planet */
const AL_HALF =
  'M90.9 20 L73 20 C71 20 70.2 22 69.6 25 C67 40 62 60 51.8 76.3 C39.6 96.5 26.9 109.6 23.8 112.6 C23.4 113 23.4 113.6 23.7 114 C26.8 117.6 40.4 133.6 55.6 160 C62.7 172.3 67.8 190.4 68.9 194.3 C69.3 196.5 70.5 198.5 73 198.5 L90.9 198.5 Z';

/** a contour that keeps its pen width under the group's scale */
const NS = (d: string) => (
  <path className={`${styles.m} ${styles.ns}`} d={d} />
);

/** a fine line that keeps its pen width under the group's scale */
const NSF = (d: string) => (
  <path className={`${styles.f} ${styles.ns}`} d={d} />
);

/** the logo; `hole` is the id of the mask (per icon, as a page can show the
    icon twice) that keeps the nib's lines out of its breather hole */
const alLogo = (hole: string) => (
  <g transform="translate(5.3 -1.7) scale(0.2)">
    <g mask={`url(#${hole})`}>
      {NS(AL_HALF)}
      <g transform="translate(186.8 0) scale(-1 1)">{NS(AL_HALF)}</g>
      {NSF('M77.5 23.5 C74.2 49.9 70.4 71.2 70.4 71.2 C66 95.5 51.5 116.9 56.8 139.2 C61.7 159.7 86.8 177.3 86.8 177.3')}
      {NSF('M108.8 23.5 C108.8 23.5 107 71 116.8 96.1 C124 114.6 142.6 137.1 142.6 137.1')}
    </g>
    {/* the breather hole: the halves' lines stop at its rim (masked off by
        the hole mask in SketchIcon), and the rim is drawn */}
    <circle className={`${styles.m} ${styles.ns}`} cx={93.4} cy={113.3} r={13.3} />
    {NS('M69.8 203.5 L117 203.5 Q121 203.5 121 207.5 L121 233 Q121 237 117 237 L69.8 237 Q65.8 237 65.8 233 L65.8 207.5 Q65.8 203.5 69.8 203.5 Z')}
  </g>
);

const ICONS: Record<Exclude<SketchKind, 'nib'>, ReactNode> = {
  candelabra: (
    <g transform="translate(24 24) scale(1.3) translate(-25 -24.5)">
      {M('M13 36 L13 27 L19 27 L19 36 M22 36 L22 20.5 L28 20.5 L28 36 M31 36 L31 27 L37 27 L37 36')}
      {M('M16 25.5 C13.5 23.5 14 20.5 16 17.5 C18 20.5 18.5 23.5 16 25.5')}
      {M('M25 19 C22.5 17 23 14 25 11 C27 14 27.5 17 25 19')}
      {M('M34 25.5 C31.5 23.5 32 20.5 34 17.5 C36 20.5 36.5 23.5 34 25.5')}
      {M('M10 36 L40 36')}
      {F('M11.5 38 L38.5 38')}
      {hatch([17.5, 29], [0, 2.5], [1.5, 0], 3)}
      {hatch([26.5, 23], [0, 2.5], [1.5, 0], 5)}
      {hatch([35.5, 29], [0, 2.5], [1.5, 0], 3)}
    </g>
  ),
  orbits: (
    <>
      <circle className={styles.m} cx={24.5} cy={25} r={11} />
      {F('M17.5 16.8 L31.5 14.8 M15 20.5 L34 17.6 M14.4 29.6 L33.6 26.8 M17.2 33.4 L31.8 31.3')}
      {/* the rings: the arc behind the planet is left out */}
      {M('M13.6 27.6 C7 29.2 2.8 29.4 2.6 27.8 C2.3 25.4 11 21.2 22 19 C33 16.8 45 16 45.6 18.4 C45.9 19.9 42 22.2 35.6 24.4')}
      {F('M14 25.3 C9.6 26.6 7.2 27.2 7.3 26.4 C7.5 25.2 14.8 22.4 23.5 20.8 C32.2 19.2 40.6 18.6 40.9 19.6 C41.1 20.3 39 21.4 35.4 22.6')}
    </>
  ),
};

/** a project's small mark, in the same loose double-line hand as its sketch */
export function SketchIcon({ kind }: { kind: SketchKind }) {
  const id = useId().replace(/:/g, '');
  const hole = `${id}-hole`;
  const art = kind === 'nib' ? alLogo(hole) : ICONS[kind];
  return (
    <svg className={styles.icon} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="5" />
          <feDisplacementMap in="SourceGraphic" scale="1.4" />
          {/* displacement samples without antialiasing: a hair of blur
              keeps the edges smooth when the mark is shown large */}
          <feGaussianBlur stdDeviation="0.18" />
        </filter>
        {kind === 'nib' && (
          <mask id={hole} maskUnits="userSpaceOnUse" x="0" y="0" width="187" height="260">
            <rect width="187" height="260" fill="#fff" />
            <circle cx={93.4} cy={113.3} r={13.3} fill="#000" />
          </mask>
        )}
      </defs>
      <g filter={`url(#${id})`}>{art}</g>
      <g className={styles.second} transform="translate(0.5 0.4)">
        {art}
      </g>
    </svg>
  );
}

/**
 * A pen-and-ink sketch on a project's blueprint sheet, in the manner of an
 * architect's study: construction lines ruled long past the object, contours
 * gone over twice, hatching for shade, dimension marks, handwritten notes on
 * leader lines. All in the sheet's ink (`currentColor`).
 *
 * The strokes run through a turbulence displacement so no line is ruler
 * straight. When the sheet scrolls in, every stroke is drawn in order
 * (construction first, then contours, hatching, notes). Without JS, or under
 * reduced motion, the sketch is simply there.
 */
export default function ProjectSketch({ kind }: { kind: SketchKind }) {
  const id = useId().replace(/:/g, '');
  const ref = useRef<SVGSVGElement>(null);
  const [armed, setArmed] = useState(false);
  const [start, setStart] = useState<number | null>(null);
  const { lines, notes } = SKETCHES[kind]();

  // ready every stroke for drawing in: dash it at its own measured length
  // (pathLength is not honoured on basic shapes everywhere), hidden one px
  // past its start so no round cap shows early, and give it its turn
  useLayoutEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const strokes = Array.from(
      svg.querySelectorAll<SVGGeometryElement>(
        `.${styles.pass} :is(path, line, circle, ellipse)`
      )
    );
    const perPass = Math.ceil(strokes.length / 2);
    strokes.forEach((el, i) => {
      const len = el.getTotalLength();
      el.style.strokeDasharray = `${len} ${len + 2}`;
      el.style.strokeDashoffset = `${len + 1}`;
      el.style.setProperty('--i', String(i % perPass));
    });
    svg.style.setProperty('--n', String(perPass));

    // then the notes, one after another once the drawing is done: the
    // leader line is ruled, then each line of text is written at a quick
    // hand's pace (by its length)
    let at = perPass * STROKE_GAP + STROKE_TIME;
    svg.querySelectorAll<SVGGElement>(`.${styles.note}`).forEach((g) => {
      const leader = g.querySelector<SVGLineElement>(`.${styles.leader}`);
      if (leader) {
        const len = leader.getTotalLength();
        leader.style.strokeDasharray = `${len} ${len + 2}`;
        leader.style.strokeDashoffset = `${len + 1}`;
        leader.style.setProperty('--at', `${at}s`);
        at += LEADER_TIME;
      }
      g.querySelectorAll<SVGTextElement>('text').forEach((t) => {
        const dur = Math.max(0.18, (t.textContent ?? '').length * WRITE_PER_CHAR);
        t.style.setProperty('--at', `${at}s`);
        t.style.setProperty('--dur', `${dur}s`);
        at += dur;
      });
      at += NOTE_GAP;
    });
    setArmed(true);
  }, [kind]);

  // once the sheet has unfolded: SheetFold sets data-open on the card, and
  // the opening takes OPEN_TIME, so no stroke draws while it is folded away
  useEffect(() => {
    const card = ref.current?.closest('article');
    if (!card) return setStart(0);
    if (card.hasAttribute('data-open')) return setStart(0);
    const mo = new MutationObserver(() => {
      if (!card.hasAttribute('data-open')) return;
      mo.disconnect();
      setStart(OPEN_TIME);
    });
    mo.observe(card, { attributes: true, attributeFilter: ['data-open'] });
    return () => mo.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      className={`${styles.sketch} ${armed ? styles.armed : ''} ${
        start !== null ? styles.drawn : ''
      }`}
      style={{ '--start': `${start ?? 0}s` } as React.CSSProperties}
      viewBox="0 0 480 480"
      aria-hidden="true"
    >
      <defs>
        <filter id={`${id}a`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="3" />
        </filter>
        <filter id={`${id}b`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.033" numOctaves="2" seed="11" />
          <feDisplacementMap in="SourceGraphic" scale="4" />
        </filter>
      </defs>
      {/* every line is gone over twice by a loose hand */}
      <g className={styles.pass} filter={`url(#${id}a)`}>
        {lines}
      </g>
      <g
        className={`${styles.pass} ${styles.second}`}
        filter={`url(#${id}b)`}
        transform="translate(1.2 0.8)"
      >
        {lines}
      </g>
      {notes}
    </svg>
  );
}
