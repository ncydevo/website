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
  - type: values
---
```

Indentation matters: use spaces, never tabs, and line items up exactly as above. After saving, `npm run check` must pass.

Anything written below the closing `---` is shown as plain text right after the hero. That's handy for simple pages.

## Section types

| `type` | What it looks like | Fields |
|--------|--------------------|--------|
| `text` | Heading on the left that stays in view while you scroll, text on the right. Without a heading, the text is one column. | `heading` (optional), `body` (Markdown), `buttons` (optional), `background` (optional) |
| `gallery` | A row of square photos that scrolls sideways. | `images` (each with `src` and `alt`), `heading` (optional), `label` (optional: what the photos show, read by screen readers), `background` (optional, default grey) |
| `values` | The shared Community / Identity / Purpose band with three shaped photos. | None. Its words and photos are in `src/_data/values.json`, and changing them there changes every page. |

**Buttons** (in `hero` or a `text` section) are a list. Each has `text` and `url`, plus an optional `style`: `outline` (black border) or `accent` (orange). Without a style, the button is filled black.

**Backgrounds:** `white` (the default for text), `grey` (the default for galleries) or `page` (the light page grey). Alternate them so neighboring sections stand apart.

## Photos

1. Put the photo in `src/images/<page-name>/`, for example `src/images/parkyds/gallery-14.jpg`. Use lowercase names with dashes. Photos from a phone are fine: the build makes small, fast versions automatically. If a photo is over about 2000px, shrink it first to keep the repo small.
2. Refer to it as `/images/parkyds/gallery-14.jpg`. Leave out `src/`.
3. Always write `alt` text: one plain sentence saying what the photo shows, as if describing it to someone on the phone.

## Adding a new section type

Only do this if no existing type can do the job (see `docs/decisions/0003-one-interior-layout.md`):

1. Add `src/_includes/sections/<type>.njk`. It receives the section's fields as `section.<field>`.
2. Add its styles to section 9 of `src/assets/css/main.css`, using the design tokens.
3. Add a row to the table above.
