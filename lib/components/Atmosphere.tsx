import styles from './Atmosphere.module.css';

/**
 * Non-interactive backdrop spanning the full page height and scrolling 1:1 with
 * the content, so every glass panel has a different slice of sky behind it.
 *
 * Two full stacks — day and night — sit on top of each other. `data-theme` on
 * <html> cross-fades between them (opacity, 800ms): `background-image` and
 * gradients can't themselves be transitioned, so the whole layer group fades
 * as one and the wash + glows move in lockstep with the photo.
 *
 * Each stack:
 *   1. golden-hour / post-sunset sky photo, blurred, stretched over the page
 *   2. wash — seats text panels without draining the photo's colour
 *   3. two blurred radial glows on a slow drift
 * Plus one shared film grain, fixed to the viewport, blend mode swapped for
 * dark so it textures without greying the dusk photo.
 */
export default function Atmosphere() {
  return (
    <div className={styles.atmosphere} aria-hidden="true">
      <div className={styles.day}>
        <div className={styles.sky} />
        <div className={styles.wash} />
        <div className={styles.glowA} />
        <div className={styles.glowB} />
      </div>
      <div className={styles.night}>
        <div className={styles.skyNight} />
        <div className={styles.washNight} />
        <div className={styles.glowANight} />
        <div className={styles.glowBNight} />
      </div>
      <div className={styles.grain} />
    </div>
  );
}
