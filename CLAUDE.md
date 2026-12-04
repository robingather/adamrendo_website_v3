# CLAUDE.md — adamrendo_website_v2

Personal site for Adam Rendo (developer + charcoal artist). "Golden-hour"
redesign, built fresh from a Claude Design project, meant to eventually replace
the v1 site at `../adamrendo_website`.

## Stack

- Next.js 15.4 (App Router) + React 19 + TypeScript
- CSS Modules only — no UI framework, no Tailwind
- `next/font/google`: **Newsreader** (display / serif), **IBM Plex Sans**
  (body), **IBM Plex Mono** (eyebrows, metadata)
- Static export: `next.config.mjs` = `output: 'export'`, `trailingSlash: true`,
  `images: { unoptimized: true }`, `distDir: 'build'`

### Gotcha: dev and build share `build/`

`distDir: 'build'` means `npm run dev` and `npm run build` write the same
folder. Running a production build while the dev server is up corrupts the dev
server (ENOENT on manifests). Run one at a time; `rm -rf build .next` if it
gets wedged.

## Commands

```bash
npm run dev      # http://localhost:3000
npm run build    # static export -> ./build
npm test         # vitest (currently no test files)
npm run lint     # BROKEN: "Plugin next not found" — inherited from v1, not a regression
```

`npm run deploy` runs `deploy.sh` (S3 `s3://adamrendo.com` + CloudFront
`E1VGY6ANNROSAM`, `AWS_PROFILE` default `adamrendo-cli`). **Not wired up / not
run** — v1 still serves production.

## Layout

```
app/
  layout.tsx          fonts, metadata, JSON-LD, Umami script, <Atmosphere/> <Nav/> <Footer/>
  globals.css         design tokens (:root), .glass, keyframes, reset
  page.tsx            home — hero, work, now+latest-drawing, drawings grid, stories grid
  now/                live Now entry (ENTRIES[0])
  then/ , then/[period]/   Now archive (ENTRIES[1..])
  drawings/           masonry gallery, has DrawingWaft
  stories/ , stories/[slug]/   markdown-backed short fiction
  about/              own layout (About.module.css), long-form
  contact/            static text page via lib/components/LegalPage
  imprint/ , privacy/ , cookies/   also via LegalPage
  sitemap.ts
lib/
  components/  Atmosphere, Nav, Footer, ProjectCard, NowEntryView, RevealController, DrawingWaft
  hooks/useReveal.ts   IntersectionObserver reveal, no-op under prefers-reduced-motion
  types.ts
content/               all site copy lives here (typed), not in JSX
  now.ts               NowEntry[] newest-first; ENTRIES[0] = live, rest = archive. period = "YYYYMM"
  drawings.ts          Drawing[] — every image is square (1:1); array order = display order
  projects.ts          Authorlytica + Museum timer + Celestial Sounds; `tagline` (design voice) vs `body` (v1 copy)
  stories.ts           reads content/stories/*.md at build time
  stories/*.md         frontmatter: title, kicker, blurb, order. `***` line = scene break
```

## Design system

Tokens in `app/globals.css` `:root`: `--paper --ink --ink-soft --ink-deep
--muted --muted-2 --muted-3 --accent(#b87a1c) --accent-soft --cream
--eyebrow(#5a421f) --brand-sub`. Opaque surfaces `--card-face --card-band
--seat-bg`. White pill-button fills `--veil-weak/-mid/-strong`. Shadows are
bare rgb triplets so each rule keeps its own alpha:
`rgba(var(--shadow-warm-rgb), .5)`, likewise `--shadow-ink-rgb`,
`--waft-lift-rgb`. Dividers `--hairline`; `--footer-glow`; `--art-tint` (wash
over the sepia drawings). Radii `--r-pill --r-panel --r-hero --r-thumb`.
`--page-max: 1180px`.

**Every colour routes through a token** — the 14 `*.module.css` files carry no
raw hex/rgba except the day/night atmosphere layers and a few faint white
rim-highlights. Add or tune a colour in one `:root` block.

### Light / dark theme

`<html data-theme="dark">` drives everything. Light is the default for every
first visit (`prefers-color-scheme` is deliberately NOT honoured); the choice
persists in `localStorage['theme']`. A blocking inline script in
`app/layout.tsx` `<head>` sets the attribute before first paint (static
export, no cookie), so a returning dark visitor sees no flash; `<html>` has
`suppressHydrationWarning`. `:root[data-theme="dark"]` in `globals.css`
re-states every token. The header toggle is `lib/components/ThemeToggle.tsx`
(sun/moon, right of the brand, inside `.brandGroup`); both icons are always in
the DOM and CSS picks one per `data-theme`, so the markup is theme-agnostic.
`viewport.themeColor` is the media-variant array form.

- **`.glass`** (global class): translucent frosted panel — `--glass-bg`
  gradient + `backdrop-filter: blur(16px) saturate(1.7)
  brightness(var(--glass-brightness))` + `--glass-border` (subtle hairline,
  not a bright white line). Used by nav pill, cards, the story reader, the
  "have a seat" badge.
- **`<Atmosphere/>`**: `position: absolute` spanning the full page (body is
  `position: relative`), scrolls 1:1 with content so each glass panel frosts a
  different slice. Two stacked layer groups — `.day` (`sky.webp`, cream wash,
  two warm drifting glows) and `.night` (`night.webp`, indigo wash, cool
  violet + ember glows) — cross-faded by `data-theme` on opacity (800ms),
  because `background-image`/gradients can't themselves transition. Plus one
  shared film grain, `position: fixed`: `overlay` blend in light,
  `soft-light` at lower opacity in dark (overlay greys the dusk photo). The
  hidden group's drift animations are paused.
- **eyebrow**: `.eyebrow` global class = mono 11px, `0.2em` tracking, uppercase,
  `--eyebrow` colour. The "Now" panel's "AUGUST 2026" and the latest-drawing
  "LATEST DRAWING" label both use this look.
- Motion respects `@media (prefers-reduced-motion: reduce)` everywhere.
- No em dashes in UI copy. No emoji.

## Drawings interaction — `lib/components/DrawingWaft.tsx`

One client component, mounted on `/drawings` and the home page. Drives every
`[data-waft]` element (the `.frame` / `.drawingThumb` wrapper, one per
drawing, each inside a positioned parent it sets `z-index` on).

- **Waft**: cursor within `RADIUS` (520px) nudges pieces sideways only (no
  vertical translate) and tilts them in 3D — `TILT_Y` (26°, left/right,
  dominant) vs `TILT_X` (7°, up/down). Direction from `tanh(offset / SOFT)` so
  the pan glides smoothly through a tile's centre instead of flipping. Slow
  ease (`EASE_IN` 0.05 / `EASE_OUT` 0.035), smoothstep radial falloff,
  per-tile random `k` so a row isn't rigid. rAF loop.
- **Rise**: the piece under the cursor scales up (`LIFT_SCALE`), lifts toward
  the viewer (`translateZ` `LIFT_Z`), deep pink shadow (`#cfb1ac`). A piece
  still growing always stacks above one shrinking (`z-index = L*100 + growing?200:0`).
- **Click to zoom**: click a piece → it flies (0.55s eased) to viewport centre
  at ~86% of the shorter axis (cap 900px); page scroll is frozen so it returns
  to the exact same spot. Closes on: click it again, cursor leaves its box
  (hit-tested in the pointermove handler, armed once the enter transition
  ends), click outside, or Escape.

Tunables are the `const`s at the top of the file.

A click whose target is inside `[data-waft-ignore]` is skipped, so a control
sitting on a tile (the WIP flip button) does not also zoom the piece.

## WIP flip — `app/drawings/DrawingTile.tsx`

A `Drawing` with a `wip` gets a round button in the bottom-right of its frame
(hidden until hover, always shown on touch and under reduced motion) that turns
the tile over to the work-in-progress shot. Once the cursor leaves, the tile
turns back on its own after `RETURN_DELAY` (3s); returning to it cancels that.
`/drawings` only; the home page tiles have no flip. Currently on `flower` and
`angel`.

A tile with no `wip` renders the plain pre-flip markup and takes an early
return — the `preserve-3d` wrappers and their promoted layers exist only on the
two tiles that use them, not on all 24.

The 3D is fussy about what sits above it. These three lock the renderer up
outright, they don't degrade gracefully:

- The `.vignette` mask moves from the frame down to each `.face`. A mask on the
  element that holds the `preserve-3d` subtree flattens the turn onto the CPU,
  and `.vignette:hover` animates that mask every frame.
- `.frameFlip` drops the frame's `overflow: hidden`; each face clips itself
  instead. A clipping, rounded ancestor over a `preserve-3d` subtree puts Chrome
  on the same slow path.
- The button is a plain `--veil-strong` fill, not `.glass`: a `backdrop-filter`
  inside the waft's rAF transforms re-blurs every frame.

`.frameFlip` also zeroes the frame's border and sets `box-shadow: none`; both
faces carry the white rim as an inset shadow AND the drop shadow as an outset,
so both turn with the card. A drop shadow left on the non-turning frame hangs
in place as a rectangular recess while the drawing is edge-on mid-flip; on the
face it foreshortens away through the turn. The waft's hover glow still lands
on the frame, but `data-waft-flip` on `.frameFlip` tells `DrawingWaft` to omit
its `0 0 0 1px` rim layer for flip tiles (same reason: the frame does not turn).

Note `getComputedStyle(flipper).transform` reports an identity matrix even
while the flip is plainly working. Do not debug this from computed styles.

## Content notes

- **Now dating**: `ENTRIES[0]` is "September 2026" and `ENTRIES[1]` "August
  2026"; **both are empty drafts with TODO items and no `figure`** (August
  therefore renders as a blank `/then/202608` page until filled). The last real
  entry is 202607 "July 2026" (it was mislabelled August). Archive continues
  202606 → 202508. `figure` is optional on `NowEntry`; `NowEntryView`,
  `app/now/page.tsx` and `ThenReader` all guard for it.
- **Drawings**: titles/alts are best-guess — safe to rename. Each entry has a
  `year: ''` slot; a non-empty year renders right-aligned in the `/drawings`
  caption row, empty renders nothing. An optional `wip` (src/alt/width/height)
  adds the flip button on `/drawings`. `LATEST_DRAWING` on the home page is just
  `DRAWINGS[0]`.
- **Stories order**: `order:` in each `.md` frontmatter. Currently
  problem-solved 1, crush-the-weaklings 2, god-of-chaos 3, sir-fluffy 4,
  number-96-michael-serto 5 (strongest first — the home page shows only the
  first three).
- **Analytics**: Umami (`cloud.umami.is`, id `bbb59f00-…`), cookieless. Footer
  copy is worded to stay truthful about it.
- **Metadata**: `metadataBase` `https://adamrendo.com`, title template
  `%s | Adam Rendo`, OG/Twitter card `/identity/banner_mini.webp`.
- **`/about`** has its **own** layout (`app/about/page.tsx` +
  `About.module.css`), not `LegalPage`: portrait beside the lede, long-form
  prose in a glass panel, `.pull` quote rule, a numbered `.credo` list, and a
  closing "Say hello" CTA. Copy is a draft (origin story, beliefs, how it is
  funded, what happens if he stops) written to be rewritten.
- **Text pages**: `/imprint`, `/privacy`, `/cookies`, `/contact`
  share `lib/components/LegalPage.tsx` (+ `.module.css`) — glass panel, back
  link, eyebrow kicker prop, optional `updated` prop. Legal copy ported from v1
  EXCEPT the Cookie Policy (rewritten: v2 Umami is cookieless, so "no cookies")
  and the Privacy Policy (email-collection / newsletter sections removed, since
  v2 has no sign-up; `updated` bumped). Footer links imprint/privacy/cookies.
- **Nav** (`lib/components/Nav.tsx`): links are Now / About / Contact; the pill
  CTA is "See my work" -> `/#work` (was "Open Authorlytica"). The hero has one
  glass CTA, "What's happening now" -> `/now`.

## Not ported from v1 (do before this replaces v1 on S3)

- Authorlytica transactional pages: `/email-confirm`, `/email-verify`,
  `/email-redirect` — **live endpoints**; already-sent confirmation emails link
  to them and will 404 if v2 goes live without them.

## Related

`../adamrendo_website` = v1 (production). Source of truth for real content that
still needs porting. Do not edit it from here.
