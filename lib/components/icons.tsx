/**
 * The six icons the site uses, inlined as SVG.
 *
 * These were rendered by @fortawesome/react-fontawesome, which cost ~25 KB
 * gzip of client JS plus a render-blocking stylesheet on every route, for six
 * glyphs that never change. The path data below is the same Font Awesome art,
 * so nothing about the design moved.
 *
 * Icon paths: Font Awesome Free 7 (fontawesome.com), CC BY 4.0.
 *
 * `overflow="visible"` and the original viewBoxes are kept deliberately: some
 * of these paths (the sun especially) extend past their own viewBox, and Font
 * Awesome's stylesheet allowed that. Squaring the viewBox instead would resize
 * the glyph relative to the text around it.
 *
 * Sizing and colour stay in CSS, as before: `.fa-inline` in globals.css for the
 * text-flow arrows, `.toggle svg` for the theme button, `.flipIcon` for the WIP
 * button. Every component takes the same className it always did.
 */

function Icon({
  path,
  viewBox = '0 0 512 512',
  className,
}: {
  path: string;
  viewBox?: string;
  className?: string;
}) {
  return (
    <svg
      className={className}
      viewBox={viewBox}
      overflow="visible"
      fill="currentColor"
      aria-hidden
    >
      <path d={path} />
    </svg>
  );
}

const ARROW_RIGHT =
  'M502.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L402.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l370.7 0-105.4 105.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z';

const ARROW_LEFT =
  'M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.3 288 480 288c17.7 0 32-14.3 32-32s-14.3-32-32-32l-370.7 0 105.4-105.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160z';

const ARROW_UP_RIGHT_FROM_SQUARE =
  'M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z';

const SUN =
  'M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20.6 11.7s-16.3-4.4-20.6-11.7L211.9 439.7 107.2 466c-8.2 2-16.8-.4-22.8-6.3S76 445 78 436.8l26.2-104.7-92.6-55.5C4.4 272.2 0 264.4 0 256s4.4-16.3 11.7-20.6L104.3 179.9 78 75.1c-2-8.2 .3-16.8 6.3-22.8S99 44 107.2 46l104.7 26.2 55.5-92.6 1.8-2.6c4.5-5.7 11.4-9.1 18.8-9.1zm0 144a144 144 0 1 0 0 288 144 144 0 1 0 0-288zm0 240a96 96 0 1 1 0-192 96 96 0 1 1 0 192z';

const MOON =
  'M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 0z';

const ROTATE =
  'M480.1 192l7.9 0c13.3 0 24-10.7 24-24l0-144c0-9.7-5.8-18.5-14.8-22.2S477.9 .2 471 7L419.3 58.8C375 22.1 318 0 256 0 127 0 20.3 95.4 2.6 219.5 .1 237 12.2 253.2 29.7 255.7s33.7-9.7 36.2-27.1C79.2 135.5 159.3 64 256 64 300.4 64 341.2 79 373.7 104.3L327 151c-6.9 6.9-8.9 17.2-5.2 26.2S334.3 192 344 192l136.1 0zm29.4 100.5c2.5-17.5-9.7-33.7-27.1-36.2s-33.7 9.7-36.2 27.1c-13.3 93-93.4 164.5-190.1 164.5-44.4 0-85.2-15-117.7-40.3L185 361c6.9-6.9 8.9-17.2 5.2-26.2S177.7 320 168 320L24 320c-13.3 0-24 10.7-24 24L0 488c0 9.7 5.8 18.5 14.8 22.2S34.1 511.8 41 505l51.8-51.8C137 489.9 194 512 256 512 385 512 491.7 416.6 509.4 292.5z';

/** Forward / "go to the next thing on this site" affordance. */
export function ArrowRight() {
  return <Icon path={ARROW_RIGHT} className="fa-inline" />;
}

/** Back / "return to the previous thing" affordance. */
export function ArrowLeft() {
  return <Icon path={ARROW_LEFT} className="fa-inline fa-inline-left" />;
}

/** Marks a link that opens another page (external site or new tab). */
export function ExternalIcon() {
  return (
    <Icon
      path={ARROW_UP_RIGHT_FROM_SQUARE}
      className="fa-inline fa-external"
    />
  );
}

/** Sunrise — shown by the theme toggle while the light theme is active. */
export function Sun({ className }: { className?: string }) {
  return <Icon path={SUN} viewBox="0 0 576 512" className={className} />;
}

/** Dusk — shown by the theme toggle while the dark theme is active. */
export function Moon({ className }: { className?: string }) {
  return <Icon path={MOON} className={className} />;
}

/** Turn a drawing over to its work-in-progress side, and back. */
export function Flip({ className }: { className?: string }) {
  return <Icon path={ROTATE} className={className} />;
}
