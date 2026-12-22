# 0003 One interior layout (modeled on ParkYDs), plus the home page

**Date:** 2026-12-11 · **Status:** Accepted (fidelity rule ends at launch, 0019)

## Context
The WordPress pages were laid out inconsistently, because getting a good layout in WordPress was hard.

## Decision
- Every page except the home page uses one shared interior layout, modeled on the old ParkYDs page (`/our-programs/youth-programs/parkyds/`).
- The home page has its own layout.
- Fidelity to the old site is loose: keep its content, structure and brand feel, and improve where it was weak.

## Consequences
New pages are built from the shared layout and its section components. If a page seems to need something new, add a shared component, not a one-off layout.
