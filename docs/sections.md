# Building a page

Every page except the home page is built the same way: a **hero** at the top, then a list of **sections**. A page file contains only words, photo paths and choices. The design lives in the shared templates, so pages always look consistent.

The model page is `src/our-programs/youth-programs/parkyds.md`. Copy it to start a new page.

## A page file

```yaml
---
layout: layouts/interior.njk
title: ParkYDs                  # browser tab and search results
description: One sentence for search results.

hero:
  title: Creating summer biking adventures for kids   # big heading; defaults to `title`
  subtitle: (and sometimes bikes)                     # optional small line under the heading
  layout: centered                                    # optional: title and intro centered, photo below (old About Us pages)
  intro: A sentence or two under the heading.
  image: /images/parkyds/hero.jpg                     # optional
  alt: What the photo shows.                          # required with image
  buttons:                                            # optional
    - text: Register
      url: https://reg.ncydevo.org/s/login/

sections:
  - type: text
    heading: About ParkYDs
    body: |
      Paragraphs in Markdown. Leave a blank line between paragraphs.

      **Bold**, [links](/support/donate/), and lists all work.
  - type: gallery
    images:
      - src: /images/parkyds/gallery-01.jpg
        alt: What the photo shows.
---
```

Indentation matters: use spaces, never tabs, and line items up exactly as above. After saving, `npm run check` must pass.

Anything written below the closing `---` is shown as plain text right after the hero. That's handy for simple pages.

**The home page** (`src/index.md`) uses `layout: layouts/home.njk`. Its hero is a full-width photo with big words: `hero.lines` (each on its own line), `hero.intro`, `hero.image` + `hero.alt` and `hero.buttons`. Below the hero, its `sections` work exactly like any other page's.

**Every page ends the same way,** after its own sections: the Community / Identity / Purpose band, the black Register / Volunteer / Donate / Coach / Sponsor band, then the footer. The base layout adds them, so page files don't list them. Change their words, photos, links or icons in `src/_data/values.json` and `src/_data/actions.json` (icons: `src/_includes/icons/`).

## Section types

Running text in sections is set in Roboto, as on the old site. On a `text`, `split` or `cards` section, `textFont: archivo` keeps it in Archivo, for the sections the old site set that way (see decision 0017).

| `type` | What it looks like | Fields |
|--------|--------------------|--------|
| `text` | Heading on the left that stays in view while you scroll, text on the right. Without a heading, the text is one column. | `heading` (optional), `headingStyle` (optional: `accent` makes the heading larger and blue, to set a section apart), `body` (Markdown; leave out `body` and `buttons` for a heading-only band that introduces the sections below it), `buttons` (optional), `background` (optional), `icon` (optional: a small black PNG in `src/assets/images/serve/`, shown above each `####` heading in the body), `rules` (optional, with `icon`: `true` draws a line between those items), `textSize` (optional: `large` for 20px grey text, as on the old Sponsor page) |
| `gallery` | A row of square photos that scrolls sideways. | `images` (each with `src` and `alt`), `heading` (optional), `label` (optional: what the photos show, read by screen readers), `background` (optional, default grey) |
| `split` | A photo beside text. | `image` + `alt`, `heading`, `headingLevel` (optional: `3` for a smaller heading, where the old site used one), `label` (small line above the heading), `body` (Markdown), `buttons`, `imagePosition` (`left` or `right`), `background`, `layout` (optional: `facts` for the Home "Cool facts" look: bigger photo, narrow text, caps heading, light tight list) |
| `cards` | A grid of short items, each with an optional photo or icon and buttons. | `heading`, `intro`, `columns` (2, 3 or 4), `items` (each with `title`, optional `label` (a small line such as ages), `text` (Markdown), optional `image` + `alt`, optional `icon` (a small black PNG in `src/assets/images/serve/`, shown big above the title), optional `buttons`), optional `note` (`title` + `text`, shown in a grey box under the grid), `background` (default grey), `layout` (optional: `list` puts the heading on the left and stacks the items on the right, with a line between them) |
| `quote` | A rider's words on a dark band, with a photo. | `quote` (without quotation marks), `name` (for example "Izzy, 17"), `image` + `alt`, `imagePosition` |
| `photo` | One photo across the full width of the page, as a break between sections. | `image`, `alt`, optional `position` (which part to keep when cropped, for example `"50% 30%"`) |
| `statement` | One big sentence, centered on a near-black band, such as the mission. | `label` (for example "Our Mission"), `text` |
| `timeline` | Years down the left, what happened on the right. | `heading`, `items` (each with `year` in quotes, like `"2024"`, and `text` (Markdown)) |
| `faq` | Questions that open to show their answer. | `heading`, `items` (each with `question` and `answer` (Markdown)) |
| `team` | Portraits of people in one group. People without a photo show as a list of names. | `heading`, `group` (`Youth`, `Adult`, `Staff` or `Coach`), optional `image` + `alt`. The people are in `src/_data/team.json`. |
| `logos` | A row of sponsor or partner logos. | `heading`, `items` (each with `name`, `image`, optional `url`) |
| `stats` | The shared black band of five big numbers with icons (trails, locations, years of coaching…). | None. The numbers, labels and icons are in `src/_data/stats.json`; the icons are white 74px PNGs in `src/assets/images/stats/`. |

**Buttons** (in `hero`, `text`, `split` and card items) are a list. Each has `text` and `url`, plus an optional `style`: `outline` (black border) or `accent` (blue). Without a style, the button is filled black.

**Backgrounds:** `white` (the default for most types), `grey`, `page` (the light page grey), `dark` (black, white text) or `accent` (NCYD blue, black text). Alternate them so neighboring sections stand apart.

**Quotes in YAML:** if a line of text starts with `*` or `"`, or contains `: ` (colon and space), put it in a `|` block (as `body` does above) or wrap it in double quotes, or the build will fail.

**People:** to add, remove or change a board member, coach or staff member, edit `src/_data/team.json`. Put their photo in `src/images/team/`. Someone without a photo yet can use `/images/team/placeholder.jpg`, or leave out `photo` to appear in the list of names.

**Forms:** the site has no contact forms. Use a button that links to `mailto:info@ncydevo.org` (see `docs/decisions/0007-email-instead-of-forms.md`).

## Photos

1. Put the photo in `src/images/<page-name>/`, for example `src/images/parkyds/gallery-14.jpg`. Use lowercase names with dashes. Photos from a phone are fine: the build makes small, fast versions automatically. If a photo is over about 2000px, shrink it first to keep the repo small.
2. Refer to it as `/images/parkyds/gallery-14.jpg`. Leave out `src/`.
3. Always write `alt` text: one plain sentence saying what the photo shows, as if describing it to someone on the phone.

## Adding a new section type

Only do this if no existing type can do the job (see `docs/decisions/0003-one-interior-layout.md`):

1. Add `src/_includes/sections/<type>.njk`. It receives the section's fields as `section.<field>`.
2. Add its styles to section 9 of `src/assets/css/main.css`, using the design tokens.
3. Add a row to the table above.
