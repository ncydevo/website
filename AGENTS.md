# NCYD website

This is the static website for NCYD at https://ncydevo.org/. It replaces the old WordPress site, and Eleventy builds it into plain HTML and CSS that can be hosted anywhere.

The site will be maintained by people who may not be developers, usually through an AI assistant. Keep changes simple and in the expected place, and run the checks after every change.

## Commands

- `npm install`: install dependencies once.
- `npm start`: preview locally with live reload.
- `npm run build`: build the site into `_site/`.
- `npm run check`: build, then check the output. **Run this after every change.** It must pass.

## Where things live

| What | Where |
|------|-------|
| Pages | `src/`, one file per page, at the same path as its URL. For example, `/support/donate/` is `src/support/donate.md`. |
| Organization facts (address, email, tax ID, social links) | `src/_data/site.json`. Change them here, never in a page. |
| Layouts and shared parts (header, footer) | `src/_includes/` |
| CSS, JS, images, fonts | `src/assets/` |
| Build config | `eleventy.config.js` |
| Site checks | `scripts/check.js` |
| Decisions and why | `docs/decisions/` |
| Rebuild plan and tickets (until the rebuild is finished) | `.wayfinder/map.md` |

## Rules

- URLs end with a trailing slash. Link to pages as `/about-us/volunteer/`, not `/about-us/volunteer`.
- Every page except the home page uses the shared interior layout. Don't create one-off layouts. See `docs/decisions/0003-one-interior-layout.md`.
- Don't add a CMS, a JS framework or a search feature. See `docs/decisions/`.
- Every image needs meaningful alt text.
- Before you change how the site works, read `docs/decisions/`. If you make a new decision of that kind, add a record there.

## Status

The site is being rebuilt from the WordPress original. See `.wayfinder/map.md` for progress. `src/_data/site.json` still needs the full organization name and the Instagram URL, which ticket 02 fills in.
