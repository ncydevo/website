---
name: add-photo
description: Use when someone gives a photo for the NCYD website — a new picture on a page, a gallery photo, a sponsor logo or a board/staff portrait. Shrinks it, files it in the right folder, adds it to the page and writes alt text with them.
---

# Add a photo

Use inside an `edit-site` task (fresh branch, preview open).

1. **Get the file.** They drop or paste it, or give a path. Accept JPEG, PNG or HEIC. Never use a photo found online unless they confirm NCYD may use it. Ask before using a photo where a young person's face is the focus if they haven't said the family agreed to photos.
2. **Pick the folder and name.** `src/images/<page-name>/` (for example `src/images/donate/`); portraits go in `src/images/team/`. Name it in lowercase with dashes: `devo-team-practice-2027.jpg`. Don't overwrite an existing file; add `-2` if the name is taken.
3. **Shrink and convert** with the Mac's built-in `sips` (the build makes the small web versions, so this only keeps the repo small):
   - `sips -s format jpeg -s formatOptions 82 -Z 2400 "<input>" --out "src/images/<page>/<name>.jpg"`
   - Portraits: `-Z 1200`. Logos stay PNG: `sips -Z 800 "<input>" --out "...png"`.
   - On Windows (no `sips`): copy the file as is if it's under 3 MB, otherwise ask them to export a smaller JPEG.
4. **Put it on the page.** Refer to it as `/images/<page>/<name>.jpg` in the field the section uses (`image`, a gallery `src`, a team `photo`). See `docs/sections.md`.
5. **Alt text** (required; the site check fails without it). Look at the photo and propose one plain sentence saying what it shows, then ask them to confirm or correct names and details: "Three riders climb a dirt trail at Theodore Wirth Park." Don't guess names. Use `alt=""` with `data-decorative` only for pure decoration, which on this site is almost never.
6. Show it in the preview and continue with `edit-site` step 4.
