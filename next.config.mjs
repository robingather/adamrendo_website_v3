import { IMAGE_SIZES, DEVICE_SIZES } from './lib/imageWidths.mjs';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  /* Not `unoptimized: true`. That is the usual static-export setting, but it
     strips srcset entirely and ships every original at full resolution. The
     custom loader points at the variants scripts/gen-images.mjs generates, so
     the export stays static and the browser still gets a real srcset. The two
     size lists must match what that script writes, hence the shared module. */
  images: {
    loader: 'custom',
    loaderFile: './lib/imageLoader.ts',
    imageSizes: IMAGE_SIZES,
    deviceSizes: DEVICE_SIZES,
  },
  /* `build` for both `next dev` and `next build`, so a production build while
     the dev server is running corrupts the dev server (ENOENT on manifests).
     NEXT_DIST_DIR is the escape hatch: `NEXT_DIST_DIR=build-check npm run build`
     verifies a production build without touching a running dev server. Nothing
     in the deploy path sets it, so `npm run deploy` still ships ./build. */
  distDir: process.env.NEXT_DIST_DIR || 'build',
};
export default nextConfig;
