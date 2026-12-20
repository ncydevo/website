---
title: Old addresses
type: ops
sources:
  - src/_data/redirects.json
  - docs/decisions/0002-canonical-trailing-slash-urls.md
  - docs/decisions/0009-redirects-from-one-list.md
updated: 2026-12-20
---

# Old addresses

Pages keep their old WordPress paths with a trailing slash (0002). Old
off-path addresses redirect from one list, `src/_data/redirects.json`, built
into `_site/_redirects` for Cloudflare (0009). `/about-us/gym-rentals/`
404s on purpose.

Not covered yet (from the 2026-12-12 parity check), to decide before the
domain moves:

- the "-archive" pages, theme demo pages (`/event-item/…`, `/event-types/…`,
  `/team-category/…`, `/author/…`);
- `/privacy/` and `/nrth-werx/`: the NCYD repo's WordPress plugins serve
  pages at these paths; check whether any emails or partners link to them
  on ncydevo.org;
- `/wp-sitemap.xml`: the new site had no sitemap on 2026-12-12.
