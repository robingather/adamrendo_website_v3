---
title: The title of the note
date: 2026-12-05
topic: Film
draft: true
---

Copy this file to a new name, such as content/notes/moneyball.md. The file
name becomes the address: /notes/moneyball/. Files that start with "_" are
skipped, so this template never shows on the site.

Frontmatter: `title` and `date` (YYYY-MM-DD) are required. `topic` is optional
free text shown above the title (Film, Book, Music, Process, anything).
`draft: true` shows the note in `npm run dev` but leaves it out of the build.
`updated: 2027-01-10` (YYYY-MM-DD) marks a later revision: the note page shows
it, and search engines and the feed read it as the date it last changed.
The title is what the note's post-it on the board shows.
`why: ...` is a short "Why read this" note on the note's overview board (the
board that opens when you click the post-it). Left out, that note shows the
whole note if it is short, or its first paragraph.
`quote: ...` is the "Quote" note on the overview. Pick a line from the
note. Left out, it shows the whole note if it is short, or its first
paragraph.
`highlight: ...` is a line from the note, shown highlighted on the overview.
Left out, there is no highlight.
`image: /notes/x.webp` and `image_alt: ...` are the cover picture (a book
cover, a still, a screenshot). It peeks out behind the post-it and hangs on
the overview, with the first image in the text.
`image_caption: ...` is an optional caption under that picture at the top of
the note's own page.

A blank line starts a new paragraph. Inline: *italic*, **bold**, and
[a link](https://example.com).

A short note (at most three paragraphs, about 300 characters, no images or
headings) is shown whole on its overview and has no page of its own. A longer
note gets its own page, and its overview links to it with "Read the note".

## A heading

An image on its own line. Put the file in public/notes/ as a .webp. The text in
quotes is an optional caption.

![What the image shows](/notes/example.webp "An optional caption")

---

Three dashes on their own line draw a rule.
