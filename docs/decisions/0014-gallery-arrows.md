# 0014 Arrow buttons on photo galleries

**Date:** 2026-12-12 · **Status:** Accepted · Partly supersedes 0008

## Context
On desktop a gallery shows about 2¾ photos. With nothing else to say the row scrolls, the cut-off photo looked like a mistake, and mouse users without a trackpad had no easy way to see the rest.

## Decision
- `src/assets/js/gallery.js` adds Previous/Next buttons under each gallery that has more photos than fit. Each click moves one photo; the buttons dim at either end.
- It's plain JavaScript with no libraries, like the menu. Without it the row still scrolls by swipe, trackpad, scrollbar or keyboard, and the buttons stay hidden.
