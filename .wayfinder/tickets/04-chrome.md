# 04 Site chrome: header, mobile menu, footer

**Status:** done (2026-12-11)

## Goal
Build the header, the navigation and the footer once, and share them on every page.

## Do
- Keep the nav as data (one file), so changing the menu is a one-file edit. Include the external My NCYD Portal link.
- Build the header, including the desktop dropdowns.
- Build the mobile menu toggle with minimal vanilla JS. It must be keyboard-accessible, use `aria-expanded`, and have focus handling.
- Footer: real NCYD info only. Tax ID 82-1248279. Drop the theme's side panel, the link to the theme demo, and the empty icon links.
- Match the reference screenshots at desktop and mobile.

## Done when
The chrome matches the reference at both widths, the mobile menu works by keyboard and touch, and there's no placeholder text.

## Outcome
- Menu data: `src/_data/nav.json`, mirroring the WordPress "Main menu" export. Adult Programs isn't in the live menu, so it isn't here either; its pages still highlight "Our Programs" (URL-prefix fallback in the `activeTrail` filter in `eleventy.config.js`). Volunteer sits under Get Involved, as on the live site.
- Header and footer partials: `src/_includes/partials/`. JS: `src/assets/js/menu.js`. CSS: sections 7 and 8 of `main.css`.
- Desktop (≥64rem): dropdowns open on hover (mouse) or from the arrow button (keyboard and touch). The current section shows as a black pill, and the Portal link is an outlined box. Youth Programs' three pages sit indented in the Our Programs dropdown instead of in a third-level flyout.
- Phones (<64rem): a "Menu" button opens a panel with collapsible sections. Without JS, the menu shows as a plain list.
- Keyboard checked in Chrome: Enter opens, Escape closes one level and returns focus, and tabbing out closes. No overlap at 1040px (the old logo/HOME bug).
- Footer text taken verbatim from the live footer. The map link is a plain Google Maps search URL (the old one carried tracking parameters). The theme's hidden placeholder block (NYC address, fake phone, "Follow on:") and the footer logo's link to the theme demo were dropped; the footer logo now links home.
- Logo resized and quantized (3.4 KB). Favicon, 192px icon and Apple touch icon made from the mark.
