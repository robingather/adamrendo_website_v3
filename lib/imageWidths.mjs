/**
 * The only list of image widths in the project.
 *
 * `next.config.mjs` feeds it to next/image as imageSizes + deviceSizes, and
 * `scripts/gen-images.mjs` generates exactly these variants into public/_gen.
 * If the two ever drift, next/image asks for a file the script never wrote and
 * the image 404s, so both import from here rather than restating the numbers.
 *
 * Chosen against the real CSS display widths (see the table in the plan):
 *   200/320  signature, the About portrait
 *   480      a drawings tile at 1x, the hero portrait
 *   800      a drawings tile at 2x, the home 4-up at 2x
 *   1200     the home "latest drawing" at 2x, a 1-column tile at 2x
 *   1600     the Now figure at 2x, a 1-column tile at 3x
 */
export const IMAGE_SIZES = [200, 320];
export const DEVICE_SIZES = [480, 800, 1200, 1600];

/** Every width a variant is generated for, ascending. */
export const ALL_WIDTHS = [...IMAGE_SIZES, ...DEVICE_SIZES];
