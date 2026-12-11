# 01 Scaffold Eleventy + agent docs

**Status:** done (2026-12-11)

## Goal
Set up an empty Eleventy project that builds to `_site/`, with the structure every later ticket relies on.

## Do
- Create `package.json` with Eleventy as the only dependency, plus `npm run build`, `npm start` and `npm run check` (stub for now; 11 fills it in).
- Set up the layout: `src/` holds pages (one file per page, at the same path as the live URL), `src/_includes/` holds layouts and partials, `src/assets/` holds CSS, JS, images and fonts.
- Configure Eleventy so every page outputs at `/path/index.html`, which gives trailing-slash URLs.
- Write a first `AGENTS.md`: what the site is, where things live, and how to build and check it. Point `CLAUDE.md` at it.
- Create `docs/decisions/` and record the first decisions: Eleventy, no CMS, the ParkYDs layout for every interior page, canonical trailing-slash URLs.

## Done when
`npm run build` succeeds on a placeholder home page, and `AGENTS.md` describes the structure.
