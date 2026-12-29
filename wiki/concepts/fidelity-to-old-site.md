---
title: Fidelity to the old site
type: concept
sources:
  - docs/decisions/0003-one-interior-layout.md
  - docs/decisions/0019-loose-fidelity-until-launch.md
  - https://github.com/ncydevo/website/pull/2
  - https://github.com/ncydevo/website/pull/3
updated: 2026-12-20
---

# Fidelity to the old site

How closely the new site should copy ncydevo.org has changed twice.

1. **2026-12-11, 0003:** loose. Keep content, structure and brand feel;
   improve where the old site was weak.
2. ~~**2026-12-13, 0016:** match sizes, spacing and layout, measured at five
   widths.~~ Withdrawn 2026-12-17; its file was deleted (read it with
   `git show bf74905^:docs/decisions/0016-match-the-old-site.md`).
3. **2026-12-17, 0019:** back to 0003's loose rule until ncydevo.org serves
   this site, then the rule ends. "As on the old site" alone isn't a reason
   for a change. What 0016 produced stays until there's a reason to change it.

Settled content choices hold either way: tax ID 82-1248279, email links
instead of forms (0007), the stats labels (0010), the shared page ending
(0015).

> ⚠ Conflict: open PRs #2 and #3 were written under 0016 and mostly copy
> old-site measurements, which 0019 no longer accepts as a reason. They need
> a decision (rework, close, or keep the parts that stand on their own).
