# 07 Interior pages: Programs section

**Status:** done (2026-12-11)

## Goal
Move these pages onto the shared interior layout, with their own content: Our Programs, Youth Programs, Devo Team, Homeschool Homies, Adult Programs.

## Do
- Use the content extracted in 02, and build only with the components from 05. If a page needs a new component, add it as a shared one and document it.
- Swap out the theme's sample images. Fix internal links to canonical trailing-slash paths.
- Keep the deferred Devo Team FAQ issues and Adult Programs' gym-rentals "LEARN MORE" link as they are, and note them in the content to-do list. Don't link to the gym-rentals page; leave a TODO comment where that link was.
- Check each page against the reference at desktop and mobile.

## Done when
Every page in this section builds, passes `npm run check`, and matches the reference except where we normalized it on purpose.

## Outcome
- All 5 pages built. Youth Programs' three dark program blocks became an image `cards` grid. The Devo FAQ uses `<details>` (no JS).
- Devo FAQ problems kept as they are and logged in `docs/content-todo.md`. Adult Programs' gym rentals card has no link, with a `TODO (owner)` comment.
- The Our Programs "Youth Programs" banner became a single image card.
- Checked in Chrome at 1440px (scaled iframe) and 390px. `npm run check` passes, every internal link resolves, and no non-trailing-slash links remain. Image import mapping: `scripts/migration/images.json`. Alt text was written from contact sheets.
