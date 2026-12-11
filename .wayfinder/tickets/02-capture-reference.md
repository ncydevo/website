# 02 Capture the live site as reference

**Status:** in progress

## Goal
Make a local snapshot of the current site that later tickets build against, so they don't have to re-fetch WordPress.

## Source (decided 2026-12-11)
The user exports from WordPress into `reference/wordpress/` (gitignored): `export.xml` (Tools → Export, All content), `uploads/` (wp-content/uploads), and optionally `themes/` (the active theme and any child theme). Screenshots aren't needed with loose fidelity. Use the live site via the web-fetch agent only to fill gaps.

## Progress (2026-12-11)
- [x] `reference/wordpress/ncyd.WordPress.2026-12-11.xml`: the user's full export (24 pages with Elementor data, 18 menu items, 22 team entries, custom CSS, 740 attachments). The Elementor kit's colors and fonts are still the defaults (Roboto, #6EC1E4…), so the real look comes from the Trekon theme CSS.
- [x] `reference/wordpress/uploads/`: all **160 images** the 18 pages and the team photos use, at their WordPress paths. Where WP has a `-scaled` copy, only that copy was fetched; `uploads-manifest.json` lists the dimensions. Fetched through the web-fetch agent (curl gets 403). Each file was matched to its URL by fetch order + type + dimensions + the fetch tool's cache, and checked against the export's recorded dimensions; none were assigned twice.
- [ ] Theme CSS, logo, favicon and font files (not in the export; fetch from the live site through web-fetch).
- [ ] Extract each page's content from the export's `_elementor_data` into clean content.

## Still to fill in `src/_data/site.json`
- The full organization name and the Instagram URL. The user may supply these later; otherwise get them from the export or the footer.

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
