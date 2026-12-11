# 0002 Same paths as the old site, with trailing slashes

**Date:** 2026-12-11 · **Status:** Accepted

## Context
Search engines and outside links already point at the WordPress URLs. The old site also had internal links pointing at off-path variants, such as `/volunteer/` and `/story-mission//leadership`, which WordPress happened to serve.

## Decision
- Every page keeps its WordPress path, with a trailing slash.
- Internal links always use the canonical path.
- Off-path variants that worked before get redirect stubs (ticket 10).
- `/about-us/gym-rentals/` deliberately returns 404, because gym rentals have been discontinued.

## Consequences
Each page builds to `<path>/index.html`. Redirects are generated from a single data file, so a host's native redirect format can be generated from the same source later.
