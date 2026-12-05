# adamrendo_website_v3

The "drawing set" redesign of adamrendo.com: the studio site presented like an
architecture studio's blueprints. Forked from v2 (the golden-hour design);
content was ported from the v1 repo, which still serves production.

## Stack

- Next.js 15.4 (App Router) + React 19 + TypeScript
- CSS Modules, no UI framework
- `next/font/google`: Archivo (display), IBM Plex Sans (body), IBM Plex Mono (labels)
- Static export (`output: 'export'`) into `build/`, same as v1

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to ./build
npm test           # vitest
```

Run dev and build one at a time: both write `build/`.

## Layout

| Path | What |
| --- | --- |
| `app/` | routes: `/`, `/now`, `/then`, `/then/[period]`, `/drawings`, `/journey`, `/about`, `/contact`, `/imprint`, `/privacy`, `/cookies` |
| `content/` | typed data: `now.ts` (live + archive), `drawings.ts`, `projects.ts`, `journey.ts`, `stories.ts` (no route yet) |
| `lib/components/` | `SheetFrame`, `GridSnap`, `Callout`, `Nav`, `Footer`, `ProjectCard`, `NowEntryView`, `DrawingWaft`, `RevealController` |
| `lib/sheets.ts` | route to sheet number (A-00, A-01, ...) |
| `app/globals.css` | design tokens, the 24px grid sheet, `.panel`, `.dim` |

## Design

Light theme is drafting vellum, dark theme is a blueprint. Everything sits on a
24px grid: box edges, rules and text baselines land on its lines. CLAUDE.md
has the rules for keeping new work on the grid.

## Monthly Now and Then

Add the new month to the **top** of `ENTRIES` in `content/now.ts` (key
`YYYYMM`, newest first). `ENTRIES[0]` is the live `/now` page; everything after
it is the `/then` archive and gets a static route automatically.

## Not yet ported from v1

The Authorlytica transactional pages (`/email-confirm`, `/email-verify`,
`/email-redirect`). **These must be ported before this repo replaces v1 on
S3**: live confirmation emails link to them.

## Deploy

`deploy.sh` is carried over from v1 (S3 `s3://adamrendo.com` + CloudFront
`E1VGY6ANNROSAM`, `AWS_PROFILE=adamrendo-cli`). It is **not wired up** for this
repo yet; v1 still serves production.
