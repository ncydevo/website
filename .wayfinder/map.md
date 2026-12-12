# Map: ncydevo.org static site

Charted 2026-12-11. The decisions that came out of it are recorded in `docs/decisions/`. **All tickets done 2026-12-11.** Going live and the GitHub org/repo are next, outside this map.

## Destination

This folder holds a finished static site that can replace the WordPress site at https://ncydevo.org/. It builds with Eleventy and can deploy to any static host. Going live is out of scope.

It's done when:

- All 18 pages exist at the same paths as today, with trailing slashes. Gym rentals is not one of them.
- The home page keeps its own layout. Every other page uses one shared layout modeled on [ParkYDs](https://ncydevo.org/our-programs/youth-programs/parkyds/), on desktop and mobile. Fidelity is loose (decided 2026-12-11): keep the content, structure and brand feel, but don't chase pixels, and clean up where the old site is weak.
- Theme placeholder text is gone: the side panel, the footer link to the theme demo, and the theme's sample images. The Leadership stand-in photos stay for now.
- The tax ID reads 82-1248279 everywhere. Internal links point at canonical paths.
- Redirects cover the old off-path URLs. `/about-us/gym-rentals/` returns 404.
- The site is mobile-friendly. The menu is accessible and uses a small amount of vanilla JS. There is no search.
- Images are optimized. Fonts are self-hosted, licenses allowing.
- One command builds the site and checks it: broken links, missing images, leftover placeholder text.
- A future editor, human or AI, can find their way: `AGENTS.md`, decision records, and a content to-do list.

## Principles

- Each page's content lives in its own file. Layout and chrome each live in exactly one place.
- Plain HTML/CSS output, with JS only for the mobile menu.
- Write each decision down where the next agent will find it.

## Route

| # | Ticket | Depends on | Status |
|---|--------|-----------|--------|
| 01 | [Scaffold Eleventy + agent docs](tickets/01-scaffold.md) | — | done |
| 02 | [Capture the live site as reference](tickets/02-capture-reference.md) | — | done |
| 03 | [Design tokens, fonts, base CSS](tickets/03-design-tokens.md) | 01, 02 | done |
| 04 | [Site chrome: header, mobile menu, footer](tickets/04-chrome.md) | 03 | done |
| 05 | [Interior layout via the ParkYDs page](tickets/05-interior-layout.md) | 04 | done |
| 06 | [Interior pages: About section](tickets/06-pages-about.md) | 05 | done |
| 07 | [Interior pages: Programs section](tickets/07-pages-programs.md) | 05 | done |
| 08 | [Interior pages: Get Involved section](tickets/08-pages-get-involved.md) | 05 | done |
| 09 | [Home page](tickets/09-home.md) | 04 | done |
| 10 | [Redirects and 404](tickets/10-redirects-404.md) | 01 | done |
| 11 | [Site checks](tickets/11-checks.md) | 01 | done |
| 12 | [Handoff: docs, decisions, to-do list](tickets/12-handoff.md) | all | done |

06–08 can run in parallel, and so can 09–11.

## Known unknowns

- **GitHub org/repo and hosting:** later. Create an org on the Free plan and apply for GitHub for Nonprofits (free Team plan). A public repo gets free Pages and Actions.
- **Fetching the live site:** settled. The export plus web-fetch (text and images) plus Chrome (computed styles). Plain curl gets 403.
- **Fidelity check:** settled. Side-by-side review against the reference screenshots, no pixel diffs.
- **Font licensing:** settled. Archivo and Lexend are both SIL OFL, so we can self-host them.

## Deferred content (not in this route; see `content-todo.md` once 12 writes it)

- Contact page intro duplicates the Volunteer intro.
- Devo Team FAQ: stale nationalyouthdevelopment.org links and email; typos.
- "Coming soon" copy on Our Approach, Community, and Adult Programs; the Story page's 2023 entry.
- **User to-do:** Adult Programs links "LEARN MORE" to gym rentals, which are going away.
- Leadership: stand-in photos for 4 people.
