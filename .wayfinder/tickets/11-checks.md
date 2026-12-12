# 11 Site checks

**Status:** done (2026-12-11)

## Goal
Give `npm run check` the power to tell a non-technical editor whether an edit broke something.

## Do
After building, check for:
- broken internal links and missing assets
- banned placeholder strings (lorem ipsum, "Grand Ventral", "+000", "07:00 - 22:00", qodeinteractive, qi-addons placeholder images), with Leadership's stand-in photo allowed on purpose
- missing alt text and page titles
- that every expected page path exists

Keep the output in plain English.

## Done when
`npm run check` passes on a clean build and fails with a clear message when one of these problems is planted.

## Outcome
- `npm run check` = `node scripts/check.js`, which runs the build itself (so it can translate build failures) after deleting stale HTML from `_site/`. It keeps `_site/img/`, so it stays fast (about 1s).
- Build-failure explanations: bad YAML (with line number), unknown section type, missing photo, bad JSON in `src/_data/`. Each names the page file.
- Post-build problems (these fail the check):
  - expected pages present, gym rentals absent
  - internal links and assets resolve
  - links end with a slash and don't use redirected old addresses
  - title on every page; description on indexable pages
  - alt text present (empty only with `data-decorative`: team portraits, stats icons)
  - banned theme strings and the old tax ID
- Identical problems on many pages are grouped, with a hint to look at shared data files.
- Notes (don't fail): the nationalyouthdevelopment.org leftovers, Leadership stand-ins, `TODO (owner|content)` comments, unused photos in `src/images/`.
- Verified by planting each kind of problem (broken link, old address, missing slash, empty alt, lorem ipsum, deleted page, unused photo, YAML colon, unknown type, missing photo, bad JSON). Each one failed with a clear message, and the clean build passes.
