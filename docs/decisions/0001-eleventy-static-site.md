# 0001 Eleventy static site, no CMS

**Date:** 2026-12-11 · **Status:** Accepted

## Context
The WordPress site was hard to lay out well and is being replaced. Future editors will probably be non-technical people working through AI prompts, not a CMS admin screen. The site has 18 pages, no blog and no search. Its two contact forms became email links (0007).

## Decision
- Build a static site with Eleventy (pinned in `package.json`).
- Use no CMS, no client-side framework, and no search.
- Plain HTML was rejected because the header, footer and menu would be copied into every page, and edits would drift between copies.
- A homemade build script was rejected because future agents already know Eleventy, but would have to learn our script.

## Consequences
- Content lives as files in the repo, and editors change it through an AI assistant or by hand.
- The site deploys to any static host.
- Adding a CMS later would need a new decision record.
