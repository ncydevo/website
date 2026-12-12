# 0009 Redirects come from one list and work on any host

**Date:** 2026-12-11 · **Status:** Accepted

## Context
Decision 0002 keeps the old addresses working. The host isn't chosen yet, and hosts disagree on redirect formats.

## Decision
- All redirects are listed once, in `src/_data/redirects.json`.
- The build makes a small redirect page at each old address: a meta refresh, a canonical link and noindex. These pages work on any static host.
- The build also writes `_site/_redirects`, which Netlify and Cloudflare Pages turn into real 301 redirects. Other hosts ignore it.
- Old addresses that differ from the real page only by a missing trailing slash or a doubled slash (such as `/our-approach`) get neither, because static hosts already fix those. A `_redirects` rule for them would redirect to itself on Netlify.
- `/about-us/gym-rentals/` is deliberately not built (0002). `npm run check` fails if it reappears.

## Consequences
If the chosen host needs another format (`vercel.json`, `.htaccess`), generate it from `redirects.json` at go-live, so there's still one list.
