# 0008 A plain-JavaScript menu that works by keyboard

**Date:** 2026-12-11 · **Status:** Accepted · Partly superseded by 0014

## Context
The site must work well on phones, and the WordPress theme's menu (with a search icon and a slide-out side panel) was heavy. Everything else on the site is static content.

## Decision
- The menu's JavaScript is `src/assets/js/menu.js`, a few dozen lines of plain JS for the phone menu and the dropdowns. It needs no libraries.
- The script only flips `aria-expanded` on buttons; the CSS shows and hides menus from that attribute.
- Keyboard and screen-reader support is required: Tab reaches everything, Enter opens, and Escape closes and returns focus. Without JS, the menu still works as a plain list (phones) or with hover and focus (desktop).
- The menu items are data (`src/_data/nav.json`), not markup.
- No search icon, no side panel.

## Consequences
- Interactive features elsewhere use HTML that works without JS (for example `<details>` for the FAQ).
- Any change to the menu should be checked by keyboard as well as by mouse and touch.
