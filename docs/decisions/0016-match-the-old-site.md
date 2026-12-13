# 0016 Match the old site closely

**Date:** 2026-12-13 · **Status:** Accepted · Supersedes the fidelity rule in 0003

## Context
0003 set a loose fidelity: keep the old site's content and feel, and improve where it was weak. The owner has since asked for the new site to look as close to the old one as possible, so visitors notice nothing when ncydevo.org moves over.

## Decision
- Match the old site's content, sizes, spacing and layout, measured from the live old site at 1920, 1440, 1024, 768 and 375px wide.
- Keep the brand blue from 0013 wherever the old site used orange.
- Keep the settled content rules: tax ID 82-1248279 (0004), email instead of forms (0007), the stats labels (0010), the shared page ending (0015), and typo and dash fixes.
- Still build pages from the shared layout and sections (0003, 0006). Where the old site differs page by page, add a section field rather than a one-off layout.

## Consequences
Content width now follows the old theme's grid (1300 / 1100 / 960px, then 86% of the screen from 1024px down), and the header and footer run the full screen width with 45px side space. Accessibility fixes (contrast, focus, alt text) stay even where the old site lacked them. The header is one of these: it stays a white bar above the page, because white menu words over a photo fail contrast wherever the photo is light.
