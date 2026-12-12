# 0012 Hosted on Cloudflare Workers, code on GitHub

**Date:** 2026-12-11 · **Status:** Accepted

## Context
The site needs a free static host that deploys automatically when the code changes. The organization created the `ncydevo` GitHub org (Free plan, to apply for GitHub for Nonprofits).

## Decision
- The code lives in the public repo `ncydevo/website`, branch `main`. Public is fine because everything in it is already public on the website. The WordPress export (`reference/`) is never committed.
- Cloudflare Workers serves `_site/` as static files; there's no server code. The settings are in `wrangler.jsonc`:
  - missing pages get `404.html` with a 404 status
  - addresses without a trailing slash redirect to the slashed address
  - `_site/_redirects` is applied as real 301 redirects (0009)
- Cloudflare's GitHub integration (Workers Builds) builds and deploys on every push to `main`, using `npm run check` as the build command. A broken site fails the build and isn't deployed (0011).
- Workers was chosen over Cloudflare Pages because Cloudflare recommends it for new projects, and because the settings are written down in the repo rather than kept only in the dashboard.

## Consequences
- Editing the site means pushing to `main`. The live site updates a minute or two later.
- The domain (ncydevo.org) moves to Cloudflare when the site goes live. Until then the site is reachable at its workers.dev address.
