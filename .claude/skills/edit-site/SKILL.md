---
name: edit-site
description: Use when someone asks to change anything on the NCYD website (ncydevo.org) — words, dates, buttons, links, a board member, the menu, a redirect or a new page. Starts a fresh branch, opens the live preview, makes the edit in the right file and shows it.
---

# Edit the website

The person asking is usually NCYD staff, not a developer. Talk in plain words. Don't show code, file contents or diffs unless they ask. Say what you changed in one or two sentences, in terms of the page ("The Donate page now says…").

## 1. Start clean
1. `git status`. If there are leftover changes from another task, stop and ask what to do with them; never discard them.
2. `git fetch origin` and `git switch -c <short-name> origin/main`, with a name from the request, such as `donate-deadline-jan-10`. One request, one branch.
3. Start the preview: the `site` server in `.claude/launch.json` (port 8080), and open the page being changed in the browser pane, so they watch it change.

## 2. Find the right file
`AGENTS.md` ("Common edits") says where each thing lives; `docs/sections.md` lists the section types and fields. Read the part you need before editing. Quick map:
- A page: the address matches the file. `/support/donate/` is `src/support/donate.md`; `/about-us/` is `src/about-us/index.md`; home is `src/index.md`.
- Board, staff, coaches: `src/_data/team.json`. Menu: `src/_data/nav.json`. Redirects: `src/_data/redirects.json`.
- If they point at something in the preview ("this paragraph", "the second button"), use the page text or a screenshot of the pane to find the words, then search `src/` for them.

## 3. Make the edit
- Change only what was asked. Keep the page's existing structure and YAML shape; copy the pattern next to it.
- Photos: use the `add-photo` skill.
- Ask before changing organization facts in `src/_data/site.json` (address, email, tax ID 82-1248279, social links), the shared bands (`values.json`, `actions.json`, `stats.json`, which change every page), or deleting a page.
- **Stop and hand off** (say "This needs Carlos or Ryan" and why) instead of editing: templates in `src/_includes/`, `src/assets/css/`, `src/assets/js/`, `scripts/`, `eleventy.config.js`, `wrangler.jsonc`, `.github/`, `.claude/`, or anything that would need a new record in `docs/decisions/`.

## 4. Show it
1. Let the preview reload and show the changed part of the page (scroll to it, take a screenshot of the pane).
2. Run `npm run check`. If it fails, fix what it names; it says which file. Don't show them the raw output, just "Fixed a problem the site check found: …".
3. Ask: "Does this look right?" Make more changes on the same branch until they're happy, then use `publish-change`.
