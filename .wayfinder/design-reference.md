# Design reference (captured from the live site, 2026-12-11)

These are computed styles read in Chrome from the ParkYDs and home pages at a 1200px window. They're for tickets 03–05. Fidelity is loose, so treat them as the brand's starting point, not a spec.

## Fonts
Both are Google Fonts under the SIL Open Font License, so self-hosting is allowed.
- **Archivo** (300/400/500/600/700): body, h2–h6, nav, buttons.
- **Lexend** (600): h1 only.
- Font Awesome is used only for the Instagram and Facebook icons. Swap in inline SVG.

## Type (desktop → mobile)
| | family | size | weight | line-height | letter-spacing |
|---|---|---|---|---|---|
| body / p | Archivo | 18px | 400 | 24px | — |
| h1 | Lexend | 55px → 40px | 600 | 1.15 | -0.015em |
| h2 | Archivo | 40px → 35px | 600 | 1.16 | -0.015em |
| h4 | Archivo | 24px | 700 | 1.25 | -0.015em |
| h5 | Archivo | 20px | 700 | 1.3 | -0.015em |
| nav link | Archivo | 13px | 700 uppercase | | |
| hero intro text | Archivo | 1.25rem | 300 | 1.5 | |

## Colors
- Text #000. Page background #F0F0F0. Section backgrounds #FFFFFF, #ECECEC, #DDDDDD, #F6F6F6.
- **Accent: #EF6F3F (orange)**, used on the back-to-top button and borders.
- Footer: #000 background, #BBBBBB text, white headings. Divider rules #3D3D3D. Light rules #C4C4C4.
- Active nav item: black pill with white text.

## Buttons
13px Archivo, weight 700, uppercase, square corners (radius 0), padding 19px 39px 17px.
- Filled: black background, white text.
- Outlined: transparent background, 2px black border, black text.

## Layout
- Content grid 960px at a 1200px window (the theme grid is wider at larger screens). Header 88px desktop and 70px mobile; the mobile header takes over at ≤1024px (Qode default).
- Header: logo left, nav centered. The theme also has a search icon and a hamburger side panel; drop both. **Bug in the old site:** at 1200px the full logo overlaps "HOME". Fix this.
- Footer: 3 columns:
  1. "Connect With Our Community" plus social icons.
  2. Org name, 501(c)(3), tax ID, donation note.
  3. "Reach Us": address and email.

  Below them, a bottom bar with the footer logo on the left and the © line on the right.

## ParkYDs page (the interior template), top to bottom
1. **Split hero:** heading (h1) and intro text on the left over a light grey (#DDDDDD/#F6F6F6) panel, a full-bleed photo on the right. No separate page-title bar (the page hides it).
2. **Two-column text section** on white: an h2 on the left (sticky), body copy with h4 subheads on the right.
3. **Photo gallery band** on #ECECEC: a carousel of square photos with dots. A simple grid or scroll-snap row is fine.
4. **Shared "Community / Identity / Purpose" band** (Elementor template 9331): three shaped photos (circle, overlapping circles, triangle), each with an h4 and a short paragraph.
5. Footer.

## Logos (in `reference/wordpress/uploads/2025/01/`)
- `logo_full-blk.png` (3863×748): the mark plus "National Center for Youth Development", black. This is the header logo.
- `logo_full-wht.png`: the white version.
- `logo-blk.png` (1069×748): the mark only, for the compact/sticky header.
- `logo_footer-2.png` (396×77): the footer logo.
- No favicon was found. Make one from the mark.

## Source material
- `reference/content/*.md`: one outline per page, generated from the export by `scripts/migration/extract_wordpress.py`. `_templates.md` holds the shared Elementor sections; `_team.md` holds the team members and their photos.
- Pages carry inline `<style>` hacks in `html` widgets, which are Elementor workarounds. Ignore them.
