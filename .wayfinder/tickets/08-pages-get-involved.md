# 08 Interior pages: Get Involved section

**Status:** todo

## Goal
Move these pages onto the shared interior layout, with their own content: Get Involved (/support/), Donate, Sponsor, Contact.

## Do
- Use the content extracted in 02, and build only with the components from 05. If a page needs a new component, add it as a shared one and document it.
- Swap out the theme's sample images. Fix internal links to canonical trailing-slash paths.
- Donate's tax ID changes to 82-1248279. The Volunteer button points at /about-us/volunteer/. Keep Contact's duplicated intro (deferred).
- Check each page against the reference at desktop and mobile.

## Done when
Every page in this section builds, passes `npm run check`, and matches the reference except where we normalized it on purpose.
