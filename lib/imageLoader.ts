/**
 * next/image loader for the static export.
 *
 * `output: 'export'` normally forces `images: { unoptimized: true }`, which
 * makes next/image emit a bare src with no srcset: every visitor downloads the
 * full 1500-2000px original no matter how small it renders. A custom loader is
 * the supported way out. It maps a source path plus a requested width onto a
 * variant that `scripts/gen-images.mjs` wrote at build time, so next/image can
 * build a real srcset and the browser picks by viewport and DPR.
 *
 * `width` is always one of lib/imageWidths.mjs, because next.config.mjs hands
 * that same list to next/image as imageSizes + deviceSizes.
 *
 * Sources narrower than the requested width are not upscaled by the script, so
 * a variant can be smaller than its name suggests. That is fine: it just means
 * the browser has nothing larger to fetch, which is true.
 */
export default function imageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
}): string {
  // .svg and .ico have no variants and gain nothing from them
  if (!src.endsWith('.webp')) return src;
  return `/_gen${src.replace(/\.webp$/, '')}-${width}.webp`;
}
