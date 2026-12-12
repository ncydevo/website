# 05 Interior layout via the ParkYDs page

**Status:** done (2026-12-11)

## Goal
Build the one interior layout every non-home page will use, by building ParkYDs faithfully.

## Do
- Study the ParkYDs reference and list its building blocks: hero, text sections, image+text, buttons, and so on.
- Build an interior layout plus a small set of reusable section components, which other pages can mix and match.
- Build `/our-programs/youth-programs/parkyds/` with it.
- Optimize images: use responsive sizes and modern formats.
- Record in `AGENTS.md` how to build a page from these components. This is the main recipe for future editors.

## Done when
ParkYDs matches the reference at desktop and mobile, and the recipe is documented.

## Outcome
- Building blocks on ParkYDs: hero (split, photo bleeding right), `text` (sticky heading and Markdown), `gallery` (scroll-snap row of square photos, 2¾ visible on desktop), `values` (the shared Community/Identity/Purpose band, with content in `src/_data/values.json`). Buttons are available in the hero and text sections.
- Pages are front matter data (decision 0006). The recipe for editors is in `docs/sections.md`, linked from AGENTS.md.
- Images: `@11ty/eleventy-img` 7.1.1 transform → WebP and JPEG, 480–1600px plus the original. Import with `python3 scripts/migration/import_images.py scripts/migration/images.json` (add entries for new pages; dest → WP upload path). None of the WP media had alt text, so it was written from the photos.
- Values shapes are CSS: circle, two overlapping circles (mask), triangle (clip-path).
- "The goal:" was an h4 with mixed weights; it's now a bold-lead paragraph.
- Checked in Chrome at 843px (stacked, phone menu) and 1440px (in a scaled iframe, because the Chrome window wouldn't widen past 843px).
- **For 06–08:** add each page's images to `images.json` and import them, then write the page file. Expect to need new section types for team lists, the Contact form, the FAQ accordion, counters and cards. Add them as shared section types and document each in `docs/sections.md`.
