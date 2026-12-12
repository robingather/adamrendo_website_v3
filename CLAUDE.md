# CLAUDE.md: adamrendo_website_v3

Personal site for Studio Adam Rendo (developer + charcoal artist). v3 is the
"drawing set" redesign: the site presented like an architecture studio's
blueprints. Forked from `../adamrendo_website_v2` (golden-hour glass design)
at v2 commit 87e6170. v1 at `../adamrendo_website` still serves production.

## Stack

- Next.js 16.5 (App Router, Turbopack for dev and build) + React 19.2 + TypeScript
- CSS Modules only — no UI framework, no Tailwind
- `next/font/google`: **Archivo** (display, technical grotesk), **IBM Plex
  Sans** (body), **IBM Plex Mono** (every label on the sheet)
- Static export: `next.config.mjs` = `output: 'export'`, `trailingSlash: true`,
  `distDir: 'build'`. Images use a custom loader (`lib/imageLoader.ts`) that
  points next/image at the variants `scripts/gen-images.mjs` writes to
  `public/_gen` (prebuild/predev)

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
npm run lint     # eslint . (flat config from eslint-config-next 16; `next lint` is gone in 16)
```

`npm run deploy` runs `deploy.sh` (S3 `s3://adamrendo.com` + CloudFront
`E1VGY6ANNROSAM`, `AWS_PROFILE` default `adamrendo-cli`). **Not wired up / not
run** — v1 still serves production.

## Layout

```
app/
  layout.tsx          fonts, metadata, JSON-LD, Umami script, <SheetFrame/> <Nav/> <Footer/>
  globals.css         design tokens (:root), grid sheet, .panel, .dim, reset
  page.tsx            home: hero, work, now+the month's film still, drawings grid (section callouts)
  now/                live Now entry (ENTRIES[0])
  then/ , then/[period]/   Now archive (ENTRIES[1..])
  drawings/           masonry gallery, has DrawingWaft
  about/              own layout (About.module.css), long-form
  contact/            drawing sheet like /about (reuses About + AboutSheet modules)
  imprint/ , privacy/ , cookies/   also via LegalPage
  sitemap.ts
lib/
  components/  SheetFrame, Callout, SheetName, Nav, Footer, ProjectCard, NowEntryView, RevealController, DrawingWaft
  hooks/useReveal.ts   IntersectionObserver reveal, no-op under prefers-reduced-motion
  types.ts
  sheets.ts            route -> sheet number map (nav, footer title block, home callouts)
content/               all site copy lives here (typed), not in JSX
  now.ts               NowEntry[] newest-first; ENTRIES[0] = live, rest = archive. period = "YYYYMM"
  drawings.ts          Drawing[] — every image is square (1:1); array order = display order
  projects.ts          Authorlytica + Museum timer + Celestial Sounds; `tagline` (design voice) vs `body` (v1 copy)
  stories.ts           reads content/stories/*.md at build time (no route renders them yet)
  stories/*.md         frontmatter: title, kicker, blurb, order. `***` line = scene break
```

## Design system: the drawing set

Tokens in `app/globals.css` `:root`. Light = **vellum** (off-white, graphite
ink, blue-pencil accent `#2b5797`). Dark = **blueprint** (Prussian blue
`#15406f`, white line, yellow-pencil accent `#ffd27a`).
`:root[data-theme="dark"]` re-states every token. Every colour routes
through a token.

- **Sheet**: the grid paper (24px minor, 120px major) plus a paper-tooth
  noise layer is the background of `<body>` (see the grid section below).
  `<SheetFrame/>` (`lib/components/SheetFrame.tsx`) is the sheet border with
  zone letters/numbers and corner registration marks.
- **Sheet numbers**: `lib/sheets.ts` maps each route to a sheet (`/` P-00,
  `/now` P-01, `/then` P-01 (the Now archive shares its sheet, so the nav has
  no gap), `/notes` P-02, `/drawings` P-03, `/about` P-04,
  `/contact` P-05, legal L-01..03). The nav, the footer title block and page
  home section callouts read from it.
- **`.panel`** (global class, replaced v2's `.glass`): `--panel` fill (half
  translucent, like vellum, so the grid shows through and text reads as
  written on it) + `--edge` rule, square corners. No backdrop-filter anywhere.
- **Linework tokens**: `--line` (drawn edge), `--hairline` (construction
  line), `--hairline-strong`. Radii are 0 (`--r-pill` 2px).
- **`.dim`** (global): a dimension line, `<div class="dim"><span>label</span></div>`.
- **`<Callout n sheet/>`**: split-circle detail callout; home section heads use
  it beside an h2 on a heavy rule.
- **Footer** = the drawing's title block (Studio, Index, Sheet, Connect, Drawn
  by, Date). `SheetName` is a client component reading `usePathname`. Connect
  is a row of Font Awesome icon links (`CONNECT` in `Footer.tsx`: email,
  YouTube, Instagram; one with an empty `href` is left out). Brand icons come
  from `@fortawesome/free-brands-svg-icons`, drawn as raw SVG like the About
  fact squares.
- **Drawings in blueprint**: the drawings look the same in both themes
  (photos of paper taped to the sheet): `--art-filter`, `--art-tint` and
  `--art-blend` hold the vellum values in dark too. Only the hero flower
  turns to white chalk, by its own invert in Home.module.css. `.vignette`
  only isolates the (now neutral) tint blend.
- **eyebrow**: `.eyebrow` = mono 11px, `0.2em` tracking, uppercase, `--eyebrow`.
  Page titles carry no eyebrow above or beside them (removed Dec 2026), except
  `/now`'s "Updated <month>".
- Buttons and small links are mono, uppercase, `0.12em` tracking, square.
- Never a card inside a card. Pages are text on the paper (About, Contact,
  Now); a framed thing inside them (screenshot, still) gets a
  hairline ink frame, not a `.panel`.
- Motion respects `@media (prefers-reduced-motion: reduce)` everywhere.
- No em dashes in UI copy. No emoji.

### The 24px grid (everything sits on it)

One cell = 24px (`--u`). The grid paper is on `<body>` (width rounded to
even px), centred: a grid line runs through the page centre, lines start at
the page top. Rules that keep boxes on it:

- **Columns**: `width: var(--col-wide | --col-mid | --col-text
  | --col-doc | --col-narrow)` + `margin-inline: auto`. Each is `round(down, 100% - 2 *
  gutter, 48px)` capped at 1200/864/768/672/624, so both edges land on lines. 1200 puts the
  wide column's edges on the heavy 120px lines (center +-600). Top-level
  text pages (Now, Then, About, Contact) all use `--col-mid`
  and the same three-cell title (`--lh: 72px`, `clamp(2.75rem, 7vw, 3.75rem)`),
  with no back link above it. `/notes` uses `--col-wide` for the board.
  Documents (the legal pages via LegalPage) use
  `--col-doc` (672): a panel with two-cell padding round a 576px measure,
  about 70 to 75 characters, so the text sits centred. Use it for any new
  rendered-markdown page. A note's own page is a drawing sheet on
  `--col-mid`: breadcrumb above a panel that opens with a ruled title
  block (Note `N-NN` counted from the oldest note, topic swatch,
  Written date, reading time), then title, lede (the first paragraph), and body.
  Images span the panel's 768px at most, with no frame, `object-fit:
  contain` (GridSnap rounds their height; cover would crop a wide logo);
  text keeps 576px. Frontmatter `image_caption` captions the top image.
  Captioned figures are
  numbered "Fig. n" by a CSS counter. Every note image is an `ImageZoom`
  (`lib/components/ImageZoom.tsx`): click opens the original file in a
  full-window `<dialog>`; wheel, +/- or double click zoom (1x to 5x), drag
  pans, Esc / Close / a click on the empty paper closes. No eyebrows or kickers on note
  headings (the owner banned them): an `##` heading renders as a plain h2.
  Inner tracks use whole cells (`round(down, 25%, 24px)`, fixed px in 24s, or
  `1fr` next to whole-cell tracks). A third needs `100% / 3 + 0.05px` or it
  rounds a cell short.
- **Spacing**: padding, margins and gaps are multiples of 24. Exceptions,
  because they belong to a word rather than to the layout: the gap between a
  link and its inline icon, the hand underline's offsets, the padding of a
  small logo inside its mat, the gap between a nav link's sheet number and
  its label.
- **Edges**: never `border` (it adds height). Use `box-shadow: var(--edge)` /
  `var(--edge-ink)`: inset top+left, outset right+bottom, so all four rules
  sit on the lines the box spans. Tables of cells that share rules use
  `--edge-cell` (opaque `--line-solid`, so shared rules are not darker).
- **Text on the lines**: `p, li, h1-h4, figcaption, .eyebrow` get
  `line-height: var(--lh, 24px)` and `position: relative; top: var(--nudge)`,
  which drops the baseline to just above the grid line. Set `--lh` (24/48/72),
  never `line-height`, on those. `--k` is the font's (ascent-descent)/2:
  Plex 0.375, Archivo 0.335 (headings). Other text that should sit on a line
  (spans, links) copies `position: relative; top: var(--nudge); line-height:
  24px`. Do not nest nudged elements (an `li` holding a `p` drops twice); a
  list item that is a layout row resets `top: 0`. Below 720px every `h1` drops
  to `--lh: 48px`.
- **GridSnap** (`lib/components/GridSnap.tsx`, mounted in the layout) rounds
  what CSS cannot: `.panel` and `[data-snap]` heights, `[data-snap-w]` widths
  (buttons, nav cells), and the body height. Re-runs on resize, font load,
  route change and DOM swaps. Images it snaps use `object-fit: cover`.
- **SheetFrame** is absolute on `<body>` with sides an exact number of cells
  from the centre; hidden under 1000px.
- To verify: in the browser, `(rect.left - bodyCentre) % 24` and
  `(rect.top + scrollY) % 24` should be 0 for every drawn box (strip reveal
  transforms first).

### Handwriting and motion (paper, not sky)

- **`HandNote`** (`lib/components/HandNote.tsx`): a note handwritten onto the
  sheet with [Tegaki](https://tegaki.ink) (`tegaki`, MIT) in its bundled
  **Caveat** hand, in `--accent` ink. Written once when it scrolls into view;
  reduced motion shows it already written (`reducedMotion="user"`). Tegaki
  and the Caveat stroke data (~700 KB raw) are `import()`ed on first use, so
  pages without a note never load them. A visually hidden copy carries the
  text for screen readers; the canvas copy is `aria-hidden`.
  Gotcha: Tegaki lays out to its container's width. A note is absolutely
  placed (no width of its own), so `HandNote` renders an invisible sizer copy
  in the same face and lays Tegaki's root over it. Without the sizer the
  canvas stays blank, with no error.
  Not used on any page at the moment (the home page's "latest drawing" note
  went with the latest drawing); `HandArrow` is its pen arrow (an SVG stroke
  drawn in, accent ink). No notes
  on section headings: the owner asked for none. A note or arrow inside a
  `[data-reveal]` block waits until that block has inked in
  (`lib/hooks/useWhenShown.ts`). Size a note with `--note-size`, never
  `font-size`.
- **Reveal** (`lib/hooks/useReveal.ts`): nothing floats or slides any more.
  When a `[data-reveal]` element scrolls in, the content inks in where it
  stands (`ink-in`, delayed by `--ink-delay` from `data-reveal-delay`). A pen
  trace round each box was tried and removed: the owner did not like it.
  Home section-head rules are ruled in left to right (`rule-in`). The hero
  signature is written stroke by stroke (`lib/components/Signature.tsx`): the
  scan sits under an SVG mask of 9 pen strokes in writing order, each drawn
  in with stroke-dashoffset. The strokes were plotted on the ink's centerline
  by `scripts/sig-skeleton.py` + `scripts/sig-strokes.py` (dev only; edit the
  waypoints in STROKES there and paste the printed paths if the signature
  image changes). HandNote writes at speed 4.5.
- **Hero**: leads with the work, not the face. One drawing
  (`HERO_DRAWING` in app/page.tsx, "Wilt", the roses), unframed and large
  (840px square, `.heroDrawing`, which carries `data-reveal` itself: an
  animated wrapper would isolate its blend), multiplied into the graph paper and
  running down past the first section rule; white chalk (invert + screen) in
  the dark theme. The column keeps a 432px square so the text centres. The
  headline has no eyebrow; "a joy forever" is accent, upright. Adam's photo is
  only a 48px round byline beside the signature; the full portrait lives on
  /about. The owner chose this so the studio does not read as vain.
- **Project marks**: `SketchIcon` shows each app's own icon traced into
  line art by `scripts/project-marks.py` (dev only) into
  `public/projects/marks/<kind>.png` (576px masks, 4x the 144px cover
  mark, filled with `--sheet-ink` via CSS `mask`): Authorlytica's 2027 nib
  (rendered from `Authorlytica/Branding/2027 Logo/icon.svg` by headless
  Edge, outline plus its highlight edges), Museum timer's app icon hatched
  like its sheet art (no frame), Celestial Sounds' ringed planet lifted off
  its app icon. The owner rejected the earlier code-drawn marks.
- **Pencil shavings** (`lib/components/Shaving.tsx`): four cut-outs in
  `public/shavings/` from a licensed iStock photo (1339623906; the owner holds
  the license), cut by `scripts/cut-shavings.py` and half desaturated. On the
  home page they lie in the margins, half under the column edge
  (`.shaveHero/.shaveWork/.shaveNow/.shaveStories`), behind their section's
  content. Offsets clamp to the real margin (`--margin`), and they are hidden
  at 1480px and below. No blend mode: each section is its own stacking
  context, so a blend could not reach the page grid. Gotcha: the
  hero is not a stacking context, so its shaving needs `z-index: 0` (with a
  selector stronger than Shaving.module.css), or it drops under the body grid.
- **Selection**: `::selection` is a highlighter (`--marker`, `--marker-ink`),
  the same yellow with dark ink on every surface.

### Project sheets (`lib/components/ProjectCard.*`)

No card panel: each project is a folded-out sheet of blueprint paper on the
vellum (`--sheet-*` tokens; in the dark theme the sheets are vellum with dark
ink). `.paper` carries the drop shadow, `.face` inside it the paper, cross
fold, facets, its own grid and the rough cut (`clip-path` polygon), so the
shadow follows the cut and never falls on the text. All art is inked in the
sheet's ink. The art is each project's own graphics, not invented
drawings (the owner rejected the earlier code-drawn pen studies as AI art),
in `lib/components/ProjectSketch.tsx`, picked by `Project.sketch`. No text
on the art: the owner asked for none.
- `nib` (Authorlytica): the long-term trend chart from the marketing site
  (`authorlytica-site/app/components/mocks/TrendMock.tsx`), redrawn in
  outline from its real `WEEKLY_K` data: weekly bars, fast/medium/slow
  averages.
- `candelabra` (Museum timer): the game's `candelabra-lit.png` and
  `glass/right.png` (the man in red) as pen strokes, every pixel by tone:
  dot, hatch, cross hatch or a solid 5-unit stroke, plus the candelabra's
  pixel outline and the painting's frame. Hatch strokes of neighbouring
  pixels are joined into long lines. Generated by `scripts/mt-blueprint.py`
  (dev only, reads `../Candle timer Assets`) into
  `lib/components/mtSketchData.ts` (do not edit by hand). Plain outlines,
  grayscale and a cyanotype were tried and rejected; so was a top-to-bottom
  wipe: the owner wants it drawn in like the other sheets.
- `orbits` (Celestial Sounds): the app's Saturn sound card in outline (play
  tab, no quote) on two orbits; the sun and nebula large on the inner
  orbit above and below the card, Europa, Titan, Callisto and Pluto smaller
  on the outer one. Icons are the app's own line art
  (`Celestial Sounds 2.0/images/planet art`), in `public/projects/cs/planets/`.
All art is drawn in a 480 x 480 space; the sheet shows only `VIEW`
(`0 56 480 400`), so the empty bands are cut and the sheet is shorter.
Every PNG is a mask (`Inked`) filled with `currentColor`, so it takes the
sheet ink in both themes. Solid strokes draw in, in order, once the sheet
has unfolded (at most 22ms apart, closer on a sheet with many strokes so
the last one starts within `DRAW_BUDGET`, 2.4s). The dashed orbits and
the planets are drawn round: each sits under a mask whose pen (`.sweep`)
draws in like a stroke, 1.2s. The fast average's dashes, the other pictures
and the card's words ink in (fade) after the strokes (a draw-in would
replace the dashes).
The options were explored on a Claude Design canvas ("Project sheet art
sketchbook"). An edge-detect filter on the old screenshots was tried and rejected:
it doubles every edge and outlines every pixel. The mark beside each name is
`SketchIcon` (same file, 48px); the `logo` image is only a
fallback for a project with no `sketch`; `composition` data in
content/projects.ts is now unused. Text keeps to the left half
of the fold, art to the right, each two cells clear of the crease. Links are
mono caps with the global `.ink-link` (globals.css): a hand underline (an
SVG mask) and, on hover, a highlighter swipe behind the words instead of a
redraw. Per context it takes `--link-marker/--link-marker-ink/--link-ul/
--ul-bottom/--mk-y`; the swipe is blue (`--link-marker`, on the sheets `--sheet-link-marker`). The home
page's "What happened before" and "View them all" use it too, without the
hand underline (only the swipe). The sheet arrives folded like a booklet
(`lib/components/SheetFold.tsx`): centred in the column (translateX -25%),
right half showing, the left half (`.flap`) folded over it with two
`backface-visibility: hidden` sides in a `preserve-3d` flap: `.flapCover`
(the project's mark at 144px and name) and `.flapInside` (a copy of the text
half, the same `Body` rendered again, `inert` + aria-hidden). SheetFold sets
`data-open` on the card once it has sat in the middle 24% of the viewport
for `DWELL` (and at least `MIN_FOLDED` after it inked in), or on click or
focus. Then the flap turns over like paper (`flap-turn`: slow peel, lift,
slight settle past flat, light falling off edge-on) while the card drifts
right; at `--open-time` (1.1s) the flap hides and the real left half (kept
hidden till then: `.paper` clipped, `> .body` visibility hidden; never clip
the card itself, it would hide the turning flap) shows. ProjectSketch draws
on `data-open` after `OPEN_TIME` (mirrors `--open-time`). Below 781px or
under reduced motion there is no fold. Keyframes used inside a CSS module must be defined in
that module: CSS modules rename keyframe names, so a global `@keyframes`
does not resolve there.

### Bare drawings

A `Drawing` with `bare: true` has its paper cut away (transparent `-bare.webp`
next to the original photo in `public/drawings/`): no plate rule, mat or
blueprint tint, so it reads as drawn on the grid. While zoomed it gets a
`--paper` sheet (`data-zoomed`, set by DrawingWaft). Every drawing is
bare now (both WIP shots too); the home grid uses `.thumbBare` for the same
look. The cut-outs were made by flat-fielding the photo
(divide by a blurred max-filtered background), mapping darkness to alpha
with a threshold to drop the paper grain, and painting one graphite colour.
Per drawing the two thresholds were tuned by eye: dark, toned portraits
(wind, aubrey, stromae, pensive) need a high full-opacity point or they turn
flat black; grainy paper (metro, japan, down, eyes) needs a higher paper
cutoff plus a median filter. To redo one, compare the cut-out against the
original on the paper colour before wiring it in.

### Light / dark theme

`<html data-theme="dark">` drives everything. Every page load is light: dark
is never remembered (no storage, no head script) and `prefers-color-scheme`
is not honoured, so the visitor always clicks for dark. Moving between pages
keeps it (client navigation). ThemeToggle clears the `localStorage['theme']`
key older versions stored. `lib/components/ThemeToggle.tsx` flips it and keeps `<meta name=theme-color>`
in step (`#f3f2ec` / `#15406f`).

## Drawings interaction — `lib/components/DrawingWaft.tsx`

One client component, mounted on `/drawings` and the home page. Drives every
`[data-waft]` element (the `.frame` / `.drawingThumb` wrapper, one per
drawing, each inside a positioned parent it sets `z-index` on).

- **No hover motion.** The cursor waft and lift were removed on request; the
  drawings sit still on the paper. Only click to zoom remains (the file and
  `data-waft` keep their old name).
- **Click to zoom**: click a piece → it flies (0.55s eased) to viewport centre
  at ~86% of the shorter axis (cap 900px); page scroll is frozen so it returns
  to the exact same spot. Closes on: click it again, cursor leaves its box
  (hit-tested in the pointermove handler, armed once the enter transition
  ends), click outside, or Escape. While zoomed, the sheet tilts slightly in
  3D under the mouse (`TILT` degrees at the viewport edge, `PERSPECTIVE`
  px), the tilt written into the same `transform` as the flight.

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

- The `.vignette` class (now just `isolation: isolate` for the blueprint tint
  blend) moves from the frame down to each `.face`. Anything that groups the
  element holding the `preserve-3d` subtree flattens the turn onto the CPU.
- `.frameFlip` drops the frame's `overflow: hidden`; each face clips itself
  instead. A clipping, rounded ancestor over a `preserve-3d` subtree puts Chrome
  on the same slow path.
- The button is a plain `--paper` fill, never a `backdrop-filter`: one inside
  the zoom's transformed tile re-blurs every frame of the flight.

`.frameFlip` also zeroes the frame's border, mat fill and `box-shadow`; both
faces carry the plate rule as a 1px outset shadow, so it turns with the
card. A drop shadow left on the non-turning frame hangs
in place as a rectangular recess while the drawing is edge-on mid-flip; on the
face it foreshortens away through the turn. The zoom's glow still lands on
the frame, but `data-waft-flip` on `.frameFlip` tells `DrawingWaft` to omit
its `0 0 0 1px` rim layer for flip tiles (same reason: the frame does not turn).

Note `getComputedStyle(flipper).transform` reports an identity matrix even
while the flip is plainly working. Do not debug this from computed styles.

## Content notes

- **Notes** (`/notes`, `/notes/[slug]`): one markdown file per note in
  `content/notes/*.md`, loaded by `content/notes.ts`. Format is documented in
  `content/notes/_template.md` (files starting with `_` are skipped). Frontmatter
  `title`, `date` (YYYY-MM-DD, required), optional `topic` and `draft: true`
  (drafts show in `npm run dev`, or in a build with `NOTES_DRAFTS=1`; never deploy with it). Under `npm run dev`, /notes has a
  "Drafts shown/hidden" button bottom right (`DraftToggle.tsx`, remembered in
  localStorage) that hides post-its with `data-draft`. Body: paragraphs, `## heading`, `---`,
  `![alt](/notes/x.webp "caption")` (WebP under `public/`; size read from the
  file header), inline `[link](url)`, `*em*`, `**bold**`. Optional `why`, `quote`
  (the Quote note's text), `highlight` feed the board and overview (see below).
  `/notes` is a board of post-its (Medium "Year in Stories" style). Each
  post-it (`app/notes/PostIt.tsx`) looks like the overview's card: no
  topic, no eyebrows (the owner asked for none), the date (mono, top), the
  title (a hook sentence was tried and replaced by the title) in Archivo 21px, centred between date and foot, clamped to 4 lines (Caveat was tried: not
  readable), and "Adam Rendo · N min" on a rule; at least 5:4, taller if
  the title needs it; one cell narrower than its column (`.card`), so the
  fanned-out pictures clear the next post-it;
  up to two of the note's pictures (`previews`: cover `image`, then body
  images) peek out behind it, or a ruled index card when it has none. It is a
  Link to `/notes/#slug`. Cursor `zoom-in`, no hover underline. A click opens the note's overview board
  (`NoteSpread.tsx`, one `<dialog>` per note, driven by `NoteSpreads.tsx`):
  the post-it flies to the centre (FLIP via WAAPI) as the same post-it
  (board width, 5:4 floor, 21px title; `--postit` in NoteSpread.module.css
  mirrors the board's columns), author, reading time and a small "Read" button (long notes only); round it
  ink in: the left note, square with 24px padding all round, laid out like
  the card: mono label at the top ("Quote", or "Why read this"), then plain
  text (links stripped, paragraphs joined) in Archivo 16px, centred in the
  square, left aligned, clamped to 7 lines; the note is 288px (Caveat, Architects Daughter and centred lines were tried
  and rejected) (`why`, else
  the whole short note, else the first paragraph with no label), an optional `highlight` in the marker, a rubber stamp centred above the card, turned about -3deg (accent
  ink, double rule, grain mask: STUDIO ADAM RENDO / N-xx / date; round icon
  stickers were rejected as off-style), and one picture (the cover, `previews[0]`) taped up with no white
  border. The
  flight matches the post-it's real size and tilt (layout box + transform
  matrix, not its bounding rect). The card is the post-it exactly (same
  size, same 4-line title clamp), so it flies with its words showing (no
  fade out or in). The owner wants it identical, never
  grown to fit the full sentence. Close: paper and button go at once, card flies home. No "About the writer" (one writer, the owner); instead a category
  card (off-white, a dot of the topic colour before its name, `TONES[].about` copy, the
  count of notes in it). Columns 360/336/360; the side pieces are smaller (note and category
  288px wide, picture up to 288x216, 16-17px type) so the card is the star. Close, Escape or a click on the empty paper flies it
  back. The open slug is the URL hash (replaceState), so the home page's
  post-its open it too. The post-it is tilted and dropped a little by a hash
  of its slug (`noteJitter`).
  Paper colour by topic via `noteTone`/`TONES` in
  `content/notes.ts` (Books yellow, Film and TV pink, Games green, Music blue,
  Process orange, Resources magenta pink, anything else lavender); tokens `--note-*` in `globals.css`,
  a step darker in Blueprint. A key above the board lists only the colours in
  use. Notes with images or headings in the body, or over about 300 chars,
  get their own page (`notePages()`; `allNotes()` re-reads `content/notes/` per call so `npm run dev` picks up new files without a restart).
  The board is a centred `flex-wrap` row, so partial rows sit in
  the middle: 3 post-its a row, 2 below 1140px, 1 below 760px. Reveal on `/notes` is the site's ink-in
  fade, like the drawings; stagger 110ms per column via `data-reveal-delay`.
  Loose tape strips (`LOOSE_TAPE` in `app/notes/page.tsx`, CSS-only, the same
  `--note-tape` as on the photos) sit in the side margins like the home
  page shavings, shown only above 1480px. With zero notes the `[slug]`
  route emits a placeholder `/notes/_none/` (static export rejects an empty
  `generateStaticParams`); it renders the 404 content.
- **Now main tags**: a `NowEntry` may set `mainArtist`, `mainMovie`,
  `mainBook` (plain names, not shown on `/now`). `currentMain()` in
  `content/now.ts` takes each from the newest entry that sets it; the About
  page's music/film/book facts read it, so updating the Now entry updates
  About. Set them on each new month.
- **Now dating**: `ENTRIES[0]` is "December 2026" (live, `/now`), then
  November and October 2026 in the archive. Archive runs 202612 -> 202508. `figure` is optional on `NowEntry`; `NowEntryView`,
  `app/now/page.tsx` and `ThenReader` all guard for it.
- **See the Future** (`FutureButton.tsx`): the answer "I guess we can't" is
  on the page under the button all along; pressed, the button hops up 18px,
  then drops away (`.fall`, 0.85s, no swing), then stays in the cell
  invisible so nothing shifts.
- **Month paging keeps your place** (`lib/navAnchor.ts`): the Now page's
  prev links (`AnchorLink`, `scroll={false}`) and ThenReader's steps save
  which nav was pressed (`data-anchor="head"|"foot"`) and its height in the
  window; the next month (`RestoreAnchor` / ThenReader's layout effect)
  scrolls so that nav sits at the same height. No jump to the top.
- **Now stills**: each `figure` points at a processed copy made by
  `scripts/now-cutout.py` (needs `BiRefNet-portrait-epoch_150.onnx` from
  rembg's releases, ~930 MB, kept outside the repo; u2net was tried and is
  worse on hair and furniture): `NAME-cut.webp` is the person cut out in
  gray, the rest of the frame a 14% ghost (`BG_ALPHA`) (`cut: true`;
  `.cut` in NowEntryView draws diagonal ink lines behind it); `NAME-gray.webp` is the whole frame gray and lifted,
  for stills with no clear figure (only `empty`, inverted). The original stills stay in public/now/.
- **Home "And the drawings"** follows `DRAWINGS_PAGE_STYLE`: in 'paper' the
  four thumbs are the originals as taped sheets (`.wall` in Home.module.css,
  `drawingTilt()` shared with /drawings). **Home "And the notes"** (callout 4):
  the newest three notes as post-its (`app/notes/PostIt.tsx`, shared with
  /notes); each links to `/notes/#slug`, which opens its overview; the section is omitted when there are
  no published notes, so a production build without notes shows nothing.
- **Drawings page style**: `DRAWINGS_PAGE_STYLE` in `content/drawings.ts`,
  `'paper'` (now) or `'bare'`. Paper maps every `-bare.webp` to its original
  photo (`DRAWINGS_PAGE`) and adds `.wall` to the table: no table rules, each
  plate a taped-up sheet with a per-title tilt (`--hang` via the CSS `rotate`
  property, which DrawingWaft's inline `transform` does not touch), straight
  while zoomed, held by two strips of `--note-tape` across the top corners
  (frame ::before/::after), which fade when a WIP tile is turned over. Plates
  are numbered oldest first as D-01.. (D-01 = last in the array; `drawingCode()`,
  also used for the home hero's tag). Home page always
  uses the bare files. A zoomed frame gets `z-index: 1` so its own caption no
  longer paints over it.
- **Drawings**: titles/alts are best-guess — safe to rename. Each entry has a
  `year: ''` slot; a non-empty year renders right-aligned in the `/drawings`
  caption row, empty renders nothing. An optional `wip` (src/alt/width/height)
  adds the flip button on `/drawings`. Beside the home Now card sits the live
  entry's film still (`NOW.figure`, framed and captioned as on /now); the
  home grid shows the first four drawings that are not the hero.
- **Hero WIP portal** (`app/HeroDrawing.tsx`): over the flower's ink a
  132px circle follows the mouse and shows the `wip` shot in place (both
  images stacked, inverse radial masks at `--px/--py`, radius `@property
  --portal-r` grows in), ringed and labelled "work in progress", to show it
  is hand drawn. The WIP loads on first hover; mouse only. The label is mono
  caps with a blue sheet tag (`FLO-01`, from the file name; `--tag-bg`).
  `.heroDrawing` is the box (no z-index, so no stacking context);
  `.heroArt` inside it holds the images, the blend, the dark-theme invert and
  `data-reveal`; ring and label sit outside the art, in page colours.
- **Stories order**: `order:` in each `.md` frontmatter. Currently
  problem-solved 1, crush-the-weaklings 2, god-of-chaos 3, sir-fluffy 4,
  number-96-michael-serto 5 (strongest first). No route renders stories in
  v2 or v3; the content is kept for a later Journal/Stories section.
- **Analytics**: Umami (`cloud.umami.is`, id `bbb59f00-…`), cookieless. Footer
  copy is worded to stay truthful about it.
- **Metadata**: `metadataBase` `https://adamrendo.com`, title template
  `%s | Adam Rendo`, OG/Twitter card `/identity/banner_mini.webp`.
- **`/about`** is a drawing sheet (`app/about/page.tsx` +
  `AboutSheet.module.css`; `About.module.css` keeps only the frame: wrap,
  title, lede, portraitImg). Top to bottom: studio header, title block (`dl`
  with the logo cell), Register of works (W-01..), Studio Achievements (A-01.., same ruled rows:
  figure, then what and when; `ACHIEVEMENTS`, updated by hand), A thing of beauty (prose on
  the paper), Design Tenets (T-01..07, in priority order), The person behind
  it, the portrait with `PortraitHotspots` (14 fact squares in two columns of
  seven; hover opens on mouse, tap/Enter on touch and keyboard; the panel takes
  no pointer events so the next square stays reachable), A short personal
  history (a revision table), What's Next? (two header-style buttons to
  /notes and /contact). There is no /journey page any more (removed Dec
  2026): the personal story is the history table, releases and redesigns
  are Process notes, achievements are the About register. Section headings are `.blockTitle`: an h2 with a 2px
  ink rule that lands on a grid line.
- **Now / Then entries** (`NowEntryView`): no card. Items are numbered ruled
  rows (48px), the still sits on the paper in a hairline frame with a mono
  "Fig." caption. The lede line carries the month code (`nowCode()`, N-01 =
  oldest) at its right end. Month buttons and See the Future are 240px,
  header-style (ink edge on paper, opaque wash on hover, no transition: a
  background fade made the text flicker). Switching months in `ThenReader`
  fades in place, no rise.
- **Text pages**: `/imprint`, `/privacy`, `/cookies`
  share `lib/components/LegalPage.tsx` (+ `.module.css`) — ruled panel, back
  link, optional `updated` prop. Legal copy ported from v1
  EXCEPT the Cookie Policy (rewritten: v2 Umami is cookieless, so "no cookies")
  and the Privacy Policy (email-collection / newsletter sections removed, since
  v2 has no sign-up; `updated` bumped). Footer links imprint/privacy/cookies.
- **Logo**: the boxed AR monogram from `../assets/2027/logo.svg`. Favicon
  is `public/identity/mark.svg` (a copy; it follows the system's dark mode),
  plus `mark.ico`, `public/favicon.ico` and `apple-touch-icon.png` rendered
  from it. On the site it is `lib/components/Logo.tsx` (inline, currentColor),
  24px in the footer title block before "Studio Adam Rendo" (not in the nav).
- **Nav** (`lib/components/Nav.tsx`): sticky (`.wrap` `top: -24px`, so the strip stops one cell below the window
  top by design; near-solid paper + blur so it reads over the sheets).
  `.wrap::before` paints clean graph paper in that gap so scrolled content
  disappears under it: the body's paper layers are shared `--paper-*` tokens
  (`.paper-layers, body` in globals.css) and Nav.tsx keeps `--paper-y` at
  minus the strip's page offset, so the band's lines meet the page grid. a ruled strip. Links are Now / Notes /
  Drawings / About / Contact, each prefixed with its sheet number.
  No CTA cell: the home page is the work, so nothing needs a "start here".

## Not ported from v1 (do before this replaces v1 on S3)

- Authorlytica transactional pages: `/email-confirm`, `/email-verify`,
  `/email-redirect` — **live endpoints**; already-sent confirmation emails link
  to them and will 404 if v2 goes live without them.

## Related

`../adamrendo_website` = v1 (production). Source of truth for real content that
still needs porting. Do not edit it from here.
