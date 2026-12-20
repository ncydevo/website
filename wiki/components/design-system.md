---
title: Design system
type: component
sources:
  - src/assets/css/main.css
  - docs/decisions/0005-type-color-tokens.md
  - docs/decisions/0013-blue-accent.md
  - docs/decisions/0017-roboto-for-running-text.md
  - src/_includes/partials/header.njk
updated: 2026-12-20
---

# Design system

One stylesheet, `src/assets/css/main.css`, with tokens at the top; `/style-guide/`
shows them.

- **Fonts (self-hosted, OFL):** Archivo for most text, Lexend for page
  titles, Roboto for running text where the old site used it (0017).
  Lexend Giga for the Home title is proposed in PR #2.
- **Color:** brand blue #6BABE3 replaced the old orange (0013); blue takes
  black text, and blue text uses `--color-accent-strong`.
- **Width and headings:** content grid and heading sizes follow the old
  theme (set 2026-12-13 under the withdrawn 0016; they stay per 0019).
- **Header:** a white bar above the page. A see-through header like the old
  site's was tried on 2026-12-13 and reverted the same day
  ([215fbbd](https://github.com/ncydevo/website/commit/215fbbd)) because white menu text over light photos fails
  contrast.
- **Scripts:** only `menu.js` (keyboard-accessible menu, 0008) and
  `gallery.js` (arrows, 0014); the site must work without JavaScript.
