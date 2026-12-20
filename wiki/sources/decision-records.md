---
title: Decision records
type: source
sources:
  - docs/decisions/README.md
updated: 2026-12-20
---

# Decision records

`docs/decisions/` is the source of truth for how the site works; this page is
only a map. New choices get the next number there, never an edit to an old
record. Numbers 0016 and 0018 are missing: 0016 was withdrawn by 0019, and
0018 is proposed in open PR #4.

| # | Decision | Status |
|---|----------|--------|
| [0001](../../docs/decisions/0001-eleventy-static-site.md) | Eleventy static site, no CMS | Accepted |
| [0002](../../docs/decisions/0002-canonical-trailing-slash-urls.md) | Same paths as the old site, with trailing slashes | Accepted |
| [0003](../../docs/decisions/0003-one-interior-layout.md) | One interior layout (modeled on ParkYDs), plus the home page | Accepted (fidelity rule ends at launch, 0019) |
| [0004](../../docs/decisions/0004-content-cleanup-rules.md) | Content cleanup during migration | Accepted |
| [0005](../../docs/decisions/0005-type-color-tokens.md) | Brand type and color tokens | Accepted (colors superseded by 0013, two-font rule by 0017) |
| [0006](../../docs/decisions/0006-pages-as-sections.md) | Pages are front matter sections; images are optimized at build | Accepted |
| [0007](../../docs/decisions/0007-email-instead-of-forms.md) | Email links instead of contact forms (for now) | Accepted |
| [0008](../../docs/decisions/0008-accessible-vanilla-menu.md) | A plain-JavaScript menu that works by keyboard | Accepted |
| [0009](../../docs/decisions/0009-redirects-from-one-list.md) | Redirects come from one list and work on any host | Accepted |
| [0010](../../docs/decisions/0010-stats-row-kept.md) | The stats row stays, with its original icons | Accepted |
| [0011](../../docs/decisions/0011-check-is-the-gate.md) | `npm run check` is the gate for every edit | Accepted |
| [0012](../../docs/decisions/0012-cloudflare-workers-hosting.md) | Hosted on Cloudflare Workers, code on GitHub | Accepted |
| [0013](../../docs/decisions/0013-blue-accent.md) | Blue accent replaces orange | Accepted |
| [0014](../../docs/decisions/0014-gallery-arrows.md) | Arrow buttons on photo galleries | Accepted |
| [0015](../../docs/decisions/0015-shared-page-ending.md) | Every page ends with the same bands | Accepted |
| [0017](../../docs/decisions/0017-roboto-for-running-text.md) | Roboto for running text, where the old site used it | Accepted |
| [0019](../../docs/decisions/0019-loose-fidelity-until-launch.md) | Loose fidelity to the old site, until launch | Accepted until ncydevo.org serves this site |
| [0020](../../docs/decisions/0020-pull-request-previews.md) | A preview link on every pull request | Accepted |
