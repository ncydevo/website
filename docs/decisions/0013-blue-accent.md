# 0013 Blue accent replaces orange

**Date:** 2026-12-12 · **Status:** Accepted

## Context
The organization supplied a new brand blue, sampled from its partner logo artwork: `#6BABE3`. It replaces the old theme's orange (`#EF6F3F`) everywhere the accent appears: accent buttons (such as "Learn More" on the home page), button hovers, accent bands, link hovers and the header rule.

## Decision
- `--color-accent: #6BABE3`. Like the orange, it takes black text (8.6:1). White text on it fails (2.5:1), so never use it.
- `--color-accent-strong: #24649B` for blue text and links: 5.6:1 on the page background, 6.2:1 on white.
- The focus ring uses the strong blue, since the light blue is too faint on white (2.5:1).
- Only the token values changed. Templates and CSS rules still say `accent`, so a future color change is again a one-line edit.

## Consequences
Supersedes the orange values in 0005; its rules (black text on the accent, a darker shade for text) still hold.
