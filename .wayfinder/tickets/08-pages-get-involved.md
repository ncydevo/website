# 08 Interior pages: Get Involved section

**Status:** done (2026-12-11)

## Goal
Move these pages onto the shared interior layout, with their own content: Get Involved (/support/), Donate, Sponsor, Contact.

## Do
- Use the content extracted in 02, and build only with the components from 05. If a page needs a new component, add it as a shared one and document it.
- Swap out the theme's sample images. Fix internal links to canonical trailing-slash paths.
- Donate's tax ID changes to 82-1248279. The Volunteer button points at /about-us/volunteer/. Keep Contact's duplicated intro (deferred).
- Check each page against the reference at desktop and mobile.

## Done when
Every page in this section builds, passes `npm run check`, and matches the reference except where we normalized it on purpose.

## Outcome
- All 4 pages built. Donate's tax ID was fixed. Get Involved's Volunteer button now points at `/about-us/volunteer/`. Contact's form became an email button, and its duplicated intro was kept with a TODO.
- Sponsor: logos are a `logos` section, and the demo counters were dropped.
- Checked in Chrome at 1440px (scaled iframe) and 390px. `npm run check` passes, every internal link resolves, and no non-trailing-slash links remain. Image import mapping: `scripts/migration/images.json`. Alt text was written from contact sheets.
