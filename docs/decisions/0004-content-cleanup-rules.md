# 0004 Content cleanup during migration

**Date:** 2026-12-11 · **Status:** Accepted · Partly superseded by 0010 (the stats row)

## Decision
- Drop all leftover theme placeholder content: the side panel (lorem ipsum, the New York address, the "+000" phone number, "07:00 - 22:00" hours), the footer link to the theme demo, and the theme's sample images.
- Keep the stand-in photos on the Leadership page until real photos arrive.
- The federal tax ID is **82-1248279**, the figure the old footer used. The body text on Donate and Volunteer said ...278, which was wrong.
- Other content issues are deferred, not fixed during migration. See the content to-do list.

## Consequences
`npm run check` will flag the known placeholder strings (ticket 11).
