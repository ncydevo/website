# 0015 Every page ends with the same bands

**Date:** 2026-12-12 · **Status:** Accepted

## Context
The old site added the Community / Identity / Purpose band and the Register / Volunteer / Donate / Coach / Sponsor band page by page, so some pages had both, some one, some neither, with no pattern.

## Decision
- `layouts/base.njk` adds both bands, in that order, to the end of every page, just before the footer. They're partials (`src/_includes/partials/values.njk` and `actions.njk`), no longer section types, so page files don't list them.
- The stats row stays a section type that a page opts into.
