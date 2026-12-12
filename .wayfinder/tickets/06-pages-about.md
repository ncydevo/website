# 06 Interior pages: About section

**Status:** done (2026-12-11)

## Goal
Move these pages onto the shared interior layout, with their own content: About Us, Story & Mission, Our Approach (/our-approach/), Community, Leadership, Our Founder, Volunteer (/about-us/volunteer/).

## Do
- Use the content extracted in 02, and build only with the components from 05. If a page needs a new component, add it as a shared one and document it.
- Swap out the theme's sample images. Fix internal links to canonical trailing-slash paths.
- Leadership keeps its stand-in photos. Volunteer's tax ID changes to 82-1248279.
- Check each page against the reference at desktop and mobile.

## Done when
Every page in this section builds, passes `npm run check`, and matches the reference except where we normalized it on purpose.

## Outcome
- All 7 pages built. New shared section types (used across 06–08): `split`, `cards`, `quote`, `statement`, `timeline`, `team`, `faq`, `logos`, `actions`. They're documented in `docs/sections.md`.
- The section_title plus background-image heroes were normalized to the standard split hero. Story & Mission's sticky-year script became a CSS-only `timeline`.
- Leadership people live in `src/_data/team.json`. Officers come first, then alphabetical; WordPress had no order. Coaches are a list of names. Portraits have empty alt because the name sits beside each one.
- Volunteer: the form became an email button (decision 0007). Tax ID fixed. "Adrenaline rush tour" (theme demo) title dropped.
- The stats row was dropped from About Us and Story & Mission, then restored (0010).
- Checked in Chrome at 1440px (scaled iframe) and 390px. `npm run check` passes, every internal link resolves, and no non-trailing-slash links remain. Image import mapping: `scripts/migration/images.json`. Alt text was written from contact sheets.
