# 12 Handoff: docs, decisions, to-do list

**Status:** done (2026-12-11)

## Goal
Leave the repo so someone else, or their AI, can keep the site running without the user.

## Do
- Finish `AGENTS.md`:
  - structure
  - how to edit a page
  - how to add a page and a menu item
  - how to build and check
  - how to deploy to a static host
- Make sure every decision in the charting log has a record in `docs/decisions/`.
- Write `content-todo.md`, holding the deferred content from the map plus the gym-rentals user to-do.
- Decide whether a project skill ("edit the NCYD site") is worth writing yet. If it is, write it.
- Have a fresh agent attempt one realistic edit using only the docs, and fix whatever trips it up.

## Done when
A fresh agent completes a sample edit from the docs alone.

## Outcome
- AGENTS.md rewritten as recipes for the common edits, a "how the site is built" section pointing at the decision records, deploy settings and history. Written with the writing-for-agents guidance: short, points to `docs/sections.md` instead of repeating it, rules phrased positively.
- New decision records cover choices made during the rebuild: 0008 (menu JS), 0009 (redirects), 0010 (stats row kept; partly supersedes 0004), 0011 (check is the gate). 0001 and 0002 got small factual updates.
- `docs/content-todo.md` was written in 06–08 and updated since.
- `package.json` has `engines.node >= 20`.
- No project skill, by the owner's call (2026-12-11).
- The fresh-agent test edit was explained to the owner and left optional. It hasn't been run.
