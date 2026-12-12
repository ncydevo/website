# 0006 Pages are front matter sections; images are optimized at build

**Date:** 2026-12-11 · **Status:** Accepted

## Context
Future editors may not be developers and will often work through an AI assistant. Pages need to stay consistent without anyone editing HTML. Photos come from phones and the old site at 1–3 MB each.

## Decision
- An interior page is a Markdown file whose front matter holds a `hero` and a list of `sections`. Each section has a `type` that picks a template in `src/_includes/sections/`. Text inside sections is Markdown. Reference: `docs/sections.md`.
- Shared content blocks (such as Community / Identity / Purpose) keep their content in `src/_data/`, so it's edited once.
- Images go through `@11ty/eleventy-img`'s HTML transform. Templates write a plain `<img>`, and the build outputs WebP and JPEG at several widths with `srcset`, lazy-loaded except in the hero. Originals live in `src/images/`, imported at no more than 1600px (`scripts/migration/import_images.py`). Logos opt out with `eleventy:ignore`.

## Consequences
- Editing a page means editing YAML and Markdown. Indentation errors break the build, and `npm run check` catches them.
- The sections loop uses Nunjucks `asyncEach`, because the Markdown filter is async and a plain `for` silently drops its output.
- The first build after adding photos takes a little longer while versions are generated. Later builds reuse them.
