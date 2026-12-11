# 02 Capture the live site as reference

**Status:** todo

## Goal
Make a local snapshot of the current site that later tickets build against, so they don't have to re-fetch WordPress.

## Do
- Find a fetch method that works. Plain `curl` gets a 403, so try a headless browser or the Chrome extension.
- For all 18 pages, save into a reference folder outside `_site/` (and keep it out of the deploy):
  - the rendered HTML
  - screenshots at desktop (1440px) and mobile (390px)
- Download every image actually used from `wp-content/uploads`, plus the theme's fonts and CSS.
- Pull out the main body content of each page as clean text and markup, ready to move into the new pages.
- Check fidelity by side-by-side review (decided). Screenshots are a guide, not a pixel target.

## Done when
The reference folder holds screenshots, assets and extracted content for all 18 pages.
