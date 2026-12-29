---
title: NCYD website overview
type: overview
sources:
  - AGENTS.md
  - docs/decisions/README.md
  - eleventy.config.js
  - wrangler.jsonc
updated: 2026-12-20
---

# NCYD website overview

The public website of the National Center for Youth Development, meant to
replace the WordPress site at <https://ncydevo.org/>. Eleventy builds plain
HTML and CSS from page files in `src/`; Cloudflare Workers serves it and
deploys `main` automatically. Until the domain moves, it runs at
<https://ncydevo.damp-fire-af4e.workers.dev/>.

- **How to edit:** [AGENTS.md](../AGENTS.md) is the guide; `docs/sections.md`
  is the page-file reference. This wiki doesn't repeat them.
- **Why it's built this way:** the numbered records in `docs/decisions/`,
  summarized in [Decision records](sources/decision-records.md).
- **Where it came from:** [Timeline](history/timeline.md) and
  [The old WordPress site](sources/wordpress-site.md).
- **Main moving parts:** [Page sections](components/page-sections.md),
  [Design system](components/design-system.md),
  [Publishing](ops/publishing.md), [Old addresses](ops/old-addresses.md).
- **Open question that shapes design work:** how closely to copy the old
  site, see [Fidelity to the old site](concepts/fidelity-to-old-site.md).

People: Ryan Arneson built the site and set its rules; Carlos Villalpando
did the December 2026 parity passes. Both are repo admins.
