---
title: Page sections
type: component
sources:
  - docs/sections.md
  - docs/decisions/0006-pages-as-sections.md
  - src/_includes/partials/sections.njk
  - src/_includes/sections/hero.njk
updated: 2026-12-20
---

# Page sections

Every page is YAML front matter with a `sections` list; each item's `type`
picks a template in `src/_includes/sections/` (0006). Fields per type are in
`docs/sections.md`, the reference to read before editing a page.

- **Types on `main` (2026-12-20):** hero, home-hero, text, split, cards,
  statement, quote, gallery, photo, stats, team, timeline, faq, logos.
- **Options added in the 2026-12-12/13 parity passes:** text-section icons
  above `####` headings (`rules` for lines between them), hero `subtitle`,
  hero `layout: centered`, `textFont: archivo`.
- **Proposed in open PRs:** hero `layout: boxed` (#2); cards `layout: list`,
  split `layout: facts`, text `textSize: large` (#3). Under 0019 these need
  a reason beyond copying the old site, see
  [Fidelity to the old site](../concepts/fidelity-to-old-site.md).
- Shared bands (values, actions) come from `src/_data/*.json` and end every
  page (0015).
- Pitfall: loops that render Markdown must use `asyncEach`; a plain `for`
  drops the output silently.
