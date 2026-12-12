# 09 Home page

**Status:** done (2026-12-11)

## Goal
Build the home page with its own layout, faithful to the reference.

## Do
- Build a home-only layout. Reuse the shared components where they fit.
- Drop any placeholder text. Fix internal links.
- Match the reference at desktop and mobile.

## Done when
The home page matches the reference at both widths and passes `npm run check`.

## Outcome
- `layouts/home.njk` = `sections/home-hero.njk` (a full-bleed photo with a dark gradient and big stacked words) + the shared sections loop (`partials/sections.njk`, also used by the interior layout).
- Everything below the hero reuses shared types: split, cards (4 columns and a `label` field were added), text, quote, actions.
- The stats row and the "Who We Serve" icons were dropped here, then restored later (0010). "Explore Park YD" became "Explore ParkYDs", and the "Adult ages 18+" card title became "Adults" with "Ages 18+" as its label.
- "Get in touch!" got a Contact Us button (the old column below it was empty).
- Page title: "National Center for Youth Development – NCYD".
- Checked at 1440px and 390px in Chrome. Fixed the photo painting over the hero's darkening layer (z-index).
