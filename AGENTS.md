# NCYD website

The website of the National Center for Youth Development (https://ncydevo.org/). Eleventy builds it into plain HTML and CSS for any static host. Editors are usually not developers, and usually work through an AI assistant. Keep each change small, make it in the file this guide names, and finish every change with a passing `npm run check`.

## Commands

- `npm install`: once, after cloning.
- `npm start`: live preview at http://localhost:8080/ that reloads as you save.
- `npm run check`: builds the site and checks it. **It must pass after every change.** When it fails, it says what's wrong and which file to fix. Its "Things to know" list doesn't fail the check.

## Common edits

Page files hold only content: words, photo paths and choices, written as settings at the top of the file. The shared templates handle the design. **`docs/sections.md` is the reference for page files**: the section types, their fields, photos and YAML pitfalls. Read it before editing a page.

- **Change a page's words or photos:** open its page file. The path in `src/` matches the page's address: `/support/donate/` is `src/support/donate.md`, `/about-us/` is `src/about-us/index.md`, and the home page is `src/index.md`.
- **Add a page:**
  1. Copy `src/our-programs/youth-programs/parkyds.md` to the path that matches the new address.
  2. Rewrite its content.
  3. Add the address to `EXPECTED_PAGES` in `scripts/check.js`.
  4. Add it to the menu if it belongs there.
- **Change the menu:** `src/_data/nav.json`.
- **Add a photo:**
  1. Put it in `src/images/<page-name>/`.
  2. Refer to it as `/images/<page-name>/<file>.jpg`.
  3. Write `alt` text: one sentence saying what it shows.
- **Board, staff and coaches** (Leadership page): `src/_data/team.json`, with portraits in `src/images/team/`.
- **Organization facts** (address, email, tax ID 82-1248279, social links, registration portal): `src/_data/site.json`. That's the one place they're written.
- **Shared bands.** Edit the data file once and every page changes:
  - Community / Identity / Purpose: `src/_data/values.json`. On every page, added by `layouts/base.njk`.
  - Register / Volunteer / Donate / Coach / Sponsor: `src/_data/actions.json`. On every page, after the band above.
  - the stats row: `src/_data/stats.json`. Only on pages that list `type: stats`.
- **Redirect an old address:** add `{ "from": "/old/", "to": "/new/" }` to `src/_data/redirects.json`.
- **Known content problems** waiting for a fix, with the file for each: `docs/content-todo.md`. Remove an item once it's fixed.

Link to pages by their full address with a final slash: `/about-us/volunteer/`. Contact happens by email links (`mailto:info@ncydevo.org`); the site has no forms.

## Editing for staff

Most changes come from NCYD staff working in Claude Desktop (decision 0018). The skills in `.claude/skills/` walk through each job: `edit-site` (any change), `add-photo`, `publish-change` (opens the pull request), `undo-change`. Staff guide: `docs/editing-with-claude.md`.

- Talk in plain words. Show code, file contents or diffs only when asked. Describe changes in terms of the page.
- One request, one branch, one pull request. Show the change in the preview (the `site` server in `.claude/launch.json`) and get a "looks good" before publishing.
- Ask before changing organization facts (`src/_data/site.json`), the shared bands (they change every page), or deleting a page. Every photo needs alt text, confirmed with the person.
- Content only. For templates, CSS, scripts, settings, `.github/`, `.claude/` or anything needing a new decision record, stop and say it needs Carlos or Ryan.
- Never push to `main`, force-push or merge; `.claude/hooks/guard.mjs` blocks these. Carlos or Ryan approves and merges.

## How the site is built

For changes beyond content. **Read `docs/decisions/` first**: each record explains a choice and why it was made. When you make a new choice about how the site works, add a record there.

- **Layouts:** `src/_includes/layouts/`. `base.njk` is the page shell. `interior.njk` is used by every page except the home page, which uses `home.njk`. Both render a page's `sections` list through `src/_includes/partials/sections.njk`.
- **Section templates:** `src/_includes/sections/`, one file per section type. When a page needs something new, add a shared section type and document it in `docs/sections.md` (decision 0003).
- **Header, menu and footer:** `src/_includes/partials/`. The menu's behavior is `src/assets/js/menu.js`. It must keep working by keyboard: Tab, Enter, Escape (0008). The only other script is `src/assets/js/gallery.js`, the photo gallery arrows (0014). Everything must still work without JavaScript.
- **CSS:** `src/assets/css/main.css`, one file.
  - Colors, type sizes, spacing and widths are tokens at the top. Build with tokens, so a design change is a one-line edit.
  - Blue (`--color-accent`) takes black text. Blue text uses `--color-accent-strong` (0005, 0013).
  - `/style-guide/` shows the type, colors and buttons.
- **Images:** the build turns each `<img src="/images/…">` into small WebP and JPEG versions (0006). Use `eleventy:ignore` to skip one, as the logos do. Use `alt="" data-decorative` only when nearby text already says what the image shows.
- **Markdown in templates:** the Markdown filter is async. Loop over anything that renders Markdown with `asyncEach`. A plain `for` silently drops its output.
- **Build config:** `eleventy.config.js`. **Checks:** `scripts/check.js` (0011).

## Deploying

The code is on GitHub at `ncydevo/website` (branch `main`). Cloudflare Workers hosts the site and deploys every change to `main` automatically, a minute or two later (decision 0012).

To publish a change, commit it on a new branch, push the branch, and open a pull request into `main` (`gh pr create`). GitHub runs `npm run check` on the pull request (`.github/workflows/check.yml`). Cloudflare builds a preview of the pull request and comments its link there; send that link to whoever reviews the change (0020). The pull request merges once the check passes and a maintainer approves it, and merging publishes it. A branch rule on `main` blocks direct pushes.

- Settings live in `wrangler.jsonc`. It serves `_site/` as static files, sends missing pages to `404.html`, and adds trailing slashes. Cloudflare applies `_site/_redirects` as 301 redirects (0009).
- In Cloudflare's dashboard the build command is `npm run check` and the deploy command is `npx wrangler deploy`. Every other branch runs the build command, then `npx wrangler preview`. A failing check stops the deploy or preview, so a broken site never goes live.
- To try the production setup locally: `npm run check`, then `npx wrangler dev`.
- `/about-us/gym-rentals/` stays missing on purpose (0002).

## History

The site was rebuilt from WordPress in December 2026. `scripts/migration/` holds the scripts that pulled content and photos from the WordPress export. The export itself is in `reference/`, which isn't committed.

`wiki/` holds a project wiki: what happened and why, kept current as work is done (rules in `.claude/rules/llm-wiki.md`). Start with `wiki/index.md`.
