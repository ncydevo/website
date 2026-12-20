---
title: The old WordPress site
type: source
sources:
  - https://ncydevo.org/
  - https://ncydevo.org/wp-json/wp/v2/pages
  - https://github.com/ncydevo/website/commit/cb7bd5b
  - scripts/migration/extract_wordpress.py
updated: 2026-12-20
---

# The old WordPress site

<https://ncydevo.org/> runs WordPress with the Trekon theme (Qode) and
Elementor. It's the reference for content until launch.

- **Size (2026-12-20):** 23 published pages, no posts, 740 media items.
  Six are "-archive" copies or the gym-rentals pages, which the rebuild
  dropped (0002).
- **Fetching it:** plain `curl` gets 403. The rebuild used a full WordPress
  export (`reference/`, gitignored, not in the repo) plus a browser for
  computed styles. A browser page can read `/wp-json/wp/v2/pages`.
- **Design notes:** the rebuild's captured styles (Archivo + Lexend, 18px
  body, orange #EF6F3F accent, 960px grid at 1200px) were in
  `.wayfinder/design-reference.md`, removed in [cb7bd5b](https://github.com/ncydevo/website/commit/cb7bd5b);
  read it with `git show cb7bd5b^:.wayfinder/design-reference.md`.
- **Known quirks:** many paragraphs set in Roboto (Elementor's default,
  0017); theme placeholder text and demo images, removed in the rebuild
  (0004); the tax ID on the old site ends in 278, the correct one in 279.
- The NCYD Salesforce repo's wiki has the 2026-12-12 parity report that
  compared the two sites page by page.
