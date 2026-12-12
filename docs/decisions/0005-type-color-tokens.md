# 0005 Brand type and color tokens

**Date:** 2026-12-11 · **Status:** Accepted (colors superseded by 0013)

## Context
The old site's look came from the Trekon theme. We read its computed styles from the live site (see `.wayfinder/design-reference.md`). It used Archivo and Lexend, black and off-white, and one orange accent, `#EF6F3F`.

## Decision
- Self-host Archivo and Lexend as variable WOFF2 files, Latin subset only (SIL OFL), copied from Fontsource. No Google Fonts requests, no runtime npm dependency.
- Keep the brand orange `#EF6F3F`, but never put white text on it: that's 3:1 and fails WCAG AA. Orange backgrounds take black text (7:1). Orange text uses `--color-accent-strong: #A83F17` (5.4:1 on the page background).
- Button hover turns orange. The old hover state wasn't captured, so this is our choice.
- Every value lives as a token in `:root` in `main.css`.

## Consequences
To rebrand, edit the tokens. To add other scripts (e.g. Vietnamese or Cyrillic), add the matching latin-ext or other subset files from Fontsource.
