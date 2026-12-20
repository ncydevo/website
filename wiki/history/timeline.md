---
title: Timeline
type: synthesis
sources:
  - docs/decisions/README.md
  - https://github.com/ncydevo/website/commit/56bd023
  - https://ncydevo.org/wp-json/wp/v2/pages
  - https://github.com/ncydevo/website/pulls?q=is%3Apr
updated: 2026-12-20
---

# Timeline

Backfilled on 2026-12-20 from the WordPress REST API dates, the git history
(56 commits) and the pull requests. Earlier dates are when content was
created on the old site, not when it went live.

## The WordPress years (2023 – 2026)

- **2023-03 – 05:** WordPress site set up on the Trekon theme; first media
  (theme demo images) and the Leadership page (2023-05-26).
- **2025-06 – 07:** most of today's pages created: Story & Mission, Donate,
  Sponsor, Our Approach, Our Founder, Community.
- **2025-10-26:** Programs section created (Our Programs, Youth Programs,
  Devo Team, ParkYDs, Homeschool Homies, Adult Programs).
- **2025-11-07 – 13:** About Us and Get Involved restructured; old copies
  kept as "-archive" pages.
- **2026:** content edits only; last edit to Devo Team on 2026-12-10.
  See [The old WordPress site](../sources/wordpress-site.md).

## The rebuild (2026-12-11)

- Ryan charted the rebuild as 12 tickets in `.wayfinder/` ([https://github.com/ncydevo/website/commit/56bd023](
  https://github.com/ncydevo/website/commit/56bd023)) and finished all of them the same day: scaffold, WordPress
  export as reference, tokens and fonts, header/menu/footer, one interior
  layout, all pages, home, redirects and 404, checks, handoff.
- Decisions 0001–0012 recorded; hosting moved to Cloudflare Workers (0012).

## Polish and parity (2026-12-12 – 13)

- 12-12, Ryan: blue accent (0013), gallery arrows (0014), shared page ending
  (0015); the `.wayfinder/` plan was moved out of the repo
  ([cb7bd5b](https://github.com/ncydevo/website/commit/cb7bd5b)).
- 12-12, Carlos: page-by-page content pass against the live old site
  (Home through Support), committed straight to `main`.
- 12-13, Carlos: visual pass under decision 0016 (match the old site):
  content grid, heading sizes, header, footer, Roboto (0017), heroes.
- 12-13, Ryan: reverted the see-through header for contrast
  ([215fbbd](https://github.com/ncydevo/website/commit/215fbbd)); added the pull-request check (PR #1). From here
  changes go through pull requests.

## Rules settle (2026-12-14 – 17)

- 12-13/14, Carlos opened PR #2 (Home and Devo heroes), #3 (second visual
  pass) and #4 (staff editing through Claude Desktop).
- 12-14: the `main` branch rule was switched on (1 approval + check).
- 12-17, Ryan: withdrew 0016 and restored loose fidelity until launch
  (0019, PR #6); preview link on every pull request (0020, PR #7).
- 12-20: this wiki added.
