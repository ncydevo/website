# NCYD website

This is the static website for the National Center for Youth Development (NCYD) at https://ncydevo.org/. It replaces the old WordPress site, and Eleventy builds it into plain HTML and CSS that can be hosted anywhere.

The site will be maintained by people who may not be developers, usually through an AI assistant. Keep changes simple and in the expected place, and run the checks after every change.

## Commands

- `npm install`: install dependencies once.
- `npm start`: preview locally with live reload.
- `npm run build`: build the site into `_site/`.
- `npm run check`: build, then check the output. **Run this after every change.** It must pass. It explains problems in plain English and says which file to fix. It covers broken links, missing pages and photos, missing alt text, titles and descriptions, leftover theme placeholder text, the wrong tax ID, and links to old addresses. Its "Things to know" list (known content to-dos, unused photos) doesn't fail the check.
- When you add a page, also add its address to `EXPECTED_PAGES` in `scripts/check.js`, so the check notices if it ever goes missing.

## Where things live

| What | Where |
|------|-------|
| Pages | `src/`, one file per page, at the same path as its URL. For example, `/support/donate/` is `src/support/donate.md`. |
| Photos | `src/images/<page-name>/`. The build makes optimized versions; see `docs/sections.md`. |
| Section templates (hero, text, gallery…) | `src/_includes/sections/` |
| Shared Community / Identity / Purpose band | `src/_data/values.json` |
| Shared Register / Volunteer / Donate / Coach / Sponsor band | `src/_data/actions.json` |
| Board, staff and coaches (Leadership page) | `src/_data/team.json` |
| Known content problems to fix | `docs/content-todo.md` |
| Redirects from old addresses | `src/_data/redirects.json` (one list; builds both redirect pages and a `_redirects` file) |
| "Page not found" page | `src/404.md` |
| Organization facts (address, email, tax ID, social links) | `src/_data/site.json`. Change them here, never in a page. |
| The menu (header navigation) | `src/_data/nav.json`. Add, remove or reorder items here; the header and phone menu update everywhere. |
| Layouts and shared parts (header, footer) | `src/_includes/` (`layouts/` and `partials/`) |
| CSS, JS, images, fonts | `src/assets/` |
| Build config | `eleventy.config.js` |
| Site checks | `scripts/check.js` |
| Decisions and why | `docs/decisions/` |
| Rebuild plan and tickets (until the rebuild is finished) | `.wayfinder/map.md` |

## Building or editing a page

**Read `docs/sections.md` first.** In short:

- An interior page is a Markdown file with `layout: layouts/interior.njk`, a `hero`, and a list of `sections` in its front matter. Each section's `type` (`text`, `split`, `cards`, `gallery`, `quote`, `faq` and others) picks a shared template.
- To make a new page, copy `src/our-programs/youth-programs/parkyds.md`, which is the model page, and change the words and photos.
- Pages hold content only: no HTML, no inline styles. If a page needs something the section types can't do, add a section type (see `docs/sections.md`) rather than a one-off.

## Styling

- All CSS is in `src/assets/css/main.css`. Colors, type sizes, spacing and the container width are design tokens (CSS custom properties) at the top of that file. Change a token, not individual rules, and don't hard-code colors in components.
- Fonts are Archivo (everything) and Lexend (h1 only). They're self-hosted from `src/assets/fonts/`; licenses are alongside.
- `/style-guide/` shows the type, colors and buttons. It isn't in the menu, and search engines are told not to index it.
- Contrast: orange (`--color-accent`) is for backgrounds and decoration, with black text on it. For orange *text*, use `--color-accent-strong`. See `docs/decisions/0005-type-color-tokens.md`.

## Redirects and going live

- To redirect an old address, add `{ "from": "/old/", "to": "/new/" }` to `src/_data/redirects.json`. The build makes a small redirect page at the old address, which works on any static host, and adds the rule to `_site/_redirects`.
- Netlify and Cloudflare Pages read `_redirects` and do real 301 redirects. Other hosts ignore it and use the redirect pages. If the host uses a different format (for example `vercel.json` or `.htaccess`), generate it from the same `redirects.json` at go-live rather than keeping a second list.
- Configure the host to serve `404.html` for missing pages (most do by default). `/about-us/gym-rentals/` must stay missing: gym rentals were discontinued (decision 0002).

## Rules

- URLs end with a trailing slash. Link to pages as `/about-us/volunteer/`, not `/about-us/volunteer`.
- Every page except the home page uses the shared interior layout. Don't create one-off layouts. See `docs/decisions/0003-one-interior-layout.md`.
- The only JavaScript is `src/assets/js/menu.js` (phone menu and dropdowns). The menu must keep working by keyboard: Tab, Enter and Escape.
- Don't add a CMS, a JS framework or a search feature. See `docs/decisions/`.
- Every image needs meaningful alt text.
- Before you change how the site works, read `docs/decisions/`. If you make a new decision of that kind, add a record there.

## Status

The site is being rebuilt from the WordPress original. See `.wayfinder/map.md` for progress.
