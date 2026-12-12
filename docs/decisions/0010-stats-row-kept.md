# 0010 The stats row stays, with its original icons

**Date:** 2026-12-11 · **Status:** Accepted · Partly supersedes 0004

## Context
The stats row (1,024 / 256 / 64 / 512 / 25) uses the theme's counter widget and demo icons, and its numbers match the theme's demo values. It was first removed as theme placeholder content under 0004.

## Decision
- The owner confirmed the numbers are real. The 25 is "years of combined coaching experience". The row is restored on Home, About Us, Story & Mission and Sponsor.
- At the owner's request, it keeps the theme's five icons (in `src/assets/images/stats/`) and closely matches the old styling. Only the count-up animation was dropped.
- The numbers, labels and icons live in `src/_data/stats.json`.

## Consequences
- The icons come from the Trekon theme NCYD licensed for its WordPress site. If their license is ever questioned, redraw them as simple SVGs.
- Everything else 0004 says about placeholder content still stands.
