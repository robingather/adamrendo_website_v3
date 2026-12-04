# adamrendo_website_v2

The golden-hour redesign of adamrendo.com — a fresh build from the Claude Design
project "Adam Rendo brand redesign" (artboard 1a, "Open the window"), with content
ported from the v1 repo.

## Stack

- Next.js 15.4 (App Router) + React 19 + TypeScript
- CSS Modules, no UI framework
- `next/font/google`: Newsreader (display), IBM Plex Sans (body), IBM Plex Mono (labels)
- Static export (`output: 'export'`) into `build/` — same as v1

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to ./build
npm test           # vitest
```

## Layout

| Path | What |
| --- | --- |
| `app/` | routes: `/`, `/now`, `/then`, `/then/[period]`, `/drawings`, `/stories`, `/stories/[slug]` |
| `content/` | typed data: `now.ts` (live + archive), `drawings.ts`, `projects.ts`, `stories.ts` |
| `lib/components/` | `Atmosphere`, `Nav`, `Footer`, `ProjectCard`, `NowEntryView`, `RevealController` |
| `lib/hooks/useReveal.ts` | scroll-reveal, no-op under `prefers-reduced-motion` |
| `app/globals.css` | design tokens, glass surface, keyframes |

## Monthly Now → Then

Add the new month to the **top** of `ENTRIES` in `content/now.ts` (key `YYYYMM`,
newest first). `ENTRIES[0]` is the live `/now` page; everything after it is the
`/then` archive and gets a static route automatically.

## Not yet ported from v1

`/imprint`, `/privacy`, `/cookies`, and the Authorlytica transactional pages
(`/email-confirm`, `/email-verify`, `/email-redirect`). The footer's
"Imprint · Privacy · Cookies" line is plain text until those pages exist. **These
must be ported before this repo replaces v1 on S3** — live confirmation emails
link to the email routes.

## Deploy

`deploy.sh` is carried over from v1 (S3 `s3://adamrendo.com` + CloudFront
`E1VGY6ANNROSAM`, `AWS_PROFILE=adamrendo-cli`). It is **not wired up** for this
repo yet; v1 still serves production.

## Backdrop

`lib/components/Atmosphere` layers a real golden-hour photo
(`public/backdrops/sky.webp`, ~33KB — rotated / downscaled from a phone shot),
a light cream wash, two drifting glows, and heavy `overlay`-blend film grain.
Artboard 1a's original sky asset existed only in the design project and came
back truncated, so this photo replaces it.
