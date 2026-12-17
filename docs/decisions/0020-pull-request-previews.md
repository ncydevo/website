# 0020 A preview link on every pull request

**Date:** 2026-12-17 · **Status:** Accepted

## Context
Reviewing a pull request's changes meant checking out its branch and running the site locally, which a reviewer who isn't a developer can't do. Preview addresses were off.

## Decision
- Cloudflare's Workers Builds builds every push to a branch other than `main`: `npm run check`, then `npx wrangler preview`. Cloudflare comments the preview link on the pull request, and later pushes update the same link. The switch is in Cloudflare's dashboard, not the repo: the Worker's Settings → Builds → Previews Base → Builds for Preview branches.
- A preview lives at `<branch>-ncydevo.<account>.workers.dev`. `wrangler.jsonc` turns on `preview_urls` and has an empty `previews` block, so a preview uses the live site's settings.
- Previews are public, like the repo (0012). Cloudflare marks workers.dev previews noindex, so search engines skip them.

## Consequences
A failing check means no preview, just as it means no deploy. Previews stay after a pull request closes; Cloudflare deletes the oldest once a Worker has 100.
