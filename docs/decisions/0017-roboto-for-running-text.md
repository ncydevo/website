# 0017 Roboto for running text, where the old site used it

**Date:** 2026-12-13 · **Status:** Accepted · Supersedes the two-font rule in 0005

## Context
On the old site the page builder set most paragraphs on inner pages in Roboto, its default font, while headings, cards with icons, intros and theme parts used Archivo. Matching the old site (0016) means matching that.

## Decision
- Self-host Roboto as variable WOFF2 files, Latin subset (SIL OFL), from Fontsource, like Archivo and Lexend (0005). Normal 43 KB, italic 47 KB; browsers download a file only on pages that use it.
- `--font-text` is Roboto. It applies to paragraphs and lists inside every section's running text (`.prose`). A `text`, `split` or `cards` section with `textFont: archivo` keeps Archivo, matching the old site: Our Approach, the icon cards on About Us, Community, Our Approach, Get Involved and Our Programs, Sponsorship Benefits and Home's "Cool facts". Hero intros, section intros, the values band and headings stay Archivo or Lexend.

## Consequences
Pages with long text load one more font file.
