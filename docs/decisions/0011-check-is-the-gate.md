# 0011 `npm run check` is the gate for every edit

**Date:** 2026-12-11 · **Status:** Accepted

## Context
Editors may not be developers. They need a single, trustworthy answer to "did my change break anything?", in words they can act on.

## Decision
- `npm run check` (`scripts/check.js`) builds the site itself and then checks it. Every change must end with it passing.
- It explains failures in plain English and names the file to fix. That includes build failures such as YAML mistakes, unknown section types, missing photos and broken data files.
- **Problems** fail the check:
  - missing or forbidden pages
  - broken links and assets
  - links without a trailing slash, or to a redirected address
  - missing titles or descriptions
  - missing alt text
  - theme leftovers and the wrong tax ID
- **Things to know** don't fail it: known content to-dos, stand-in photos and unused photos.
- Empty alt text is allowed only on images marked `data-decorative` (team portraits, stats icons).

## Consequences
- New pages are added to `EXPECTED_PAGES` in `scripts/check.js`.
- When a new kind of mistake turns up, add a check for it, with a plain-English message.
- A deploy pipeline should run `npm run check`, not just `npm run build`.
