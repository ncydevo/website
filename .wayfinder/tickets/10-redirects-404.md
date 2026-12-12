# 10 Redirects and 404

**Status:** done (2026-12-11)

## Goal
Keep old links working on any static host, and remove gym rentals on purpose.

## Do
- Write redirect stubs that work on any host: a meta refresh plus `rel=canonical`, generated from one data file. Redirect:
  - /story-mission/ → /about-us/story-mission/
  - /story-mission//leadership → /about-us/leadership/
  - /our-approach → /our-approach/
  - /our-programs/youth-programs//parkyds → /our-programs/youth-programs/parkyds/
  - /volunteer/ → /about-us/volunteer/
- Note in `AGENTS.md` that hosts with native redirects (Netlify `_redirects`, etc.) should get them generated from the same data file at go-live.
- Build a branded `404.html`. Don't create `/about-us/gym-rentals/`, so it 404s.

## Done when
Each old path lands on its canonical page, and gym-rentals shows the 404 page.

## Outcome
- `src/_data/redirects.json` lists all 5 old addresses. `redirectStubs` (eleventy.config.js) tidies each one (collapses `//`, adds the trailing slash). Only the ones still different from their target get a stub page (`src/redirect-stubs.njk`: meta refresh, canonical, noindex). That's 3 stubs: /story-mission/, /story-mission/leadership/, /volunteer/.
- `/our-approach` and `//parkyds` are left to the host's own trailing-slash handling (verified on the dev server: 301 to the slash form, which is the real page).
- `_site/_redirects` (Netlify/Cloudflare format) is generated from the same list, stubs only. A slash-only rule would loop on Netlify.
- `src/404.md` → `/404.html`, a branded page on the interior layout with popular links. The dev server serves it for /about-us/gym-rentals(/) with a 404 status.
- Go-live notes are in AGENTS.md ("Redirects and going live").
