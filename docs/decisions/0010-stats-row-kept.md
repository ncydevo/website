# 0010 The stats row stays, with its original icons

**Date:** 2026-12-11 · **Status:** Accepted · Partly supersedes 0004

## Context
The stats row (1,024 / 256 / 64 / 512 / 25) was first removed under 0004 as possible placeholder content.

## Decision
- The owner confirmed the numbers are real. The 25 is "years of combined coaching experience". The row is restored on Home, About Us, Story & Mission and Sponsor.
- At the owner's request, it keeps its original five icons (in `src/assets/images/stats/`) and closely matches the old styling. Only the count-up animation was dropped.
- The numbers, labels and icons live in `src/_data/stats.json`.
