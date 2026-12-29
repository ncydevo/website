# 0018 Staff edit the site through Claude Desktop

**Date:** 2026-12-13 · **Status:** Accepted

## Context
Day-to-day changes (dates, words, photos, board members) are made by NCYD staff who aren't developers. They use Claude Desktop. A visual content management system would add an account and a service to look after, and still couldn't do everything the section templates allow.

## Decision
- Staff open this repository in Claude Desktop's Code tab and ask for changes in plain words. Project skills in `.claude/skills/` (`edit-site`, `add-photo`, `publish-change`, `undo-change`) say how Claude works for them; `AGENTS.md` ("Editing for staff") holds the rules.
- The "what you see" view is the local preview (`npm start`, the `site` server in `.claude/launch.json`) in the app's browser pane. It reloads as files change.
- Every change is a pull request. Carlos or Ryan (`.github/CODEOWNERS`) approves and merges it; merging publishes it (0012).
- `.claude/settings.json` allows the routine commands and `.claude/hooks/guard.mjs` blocks pushing to `main`, force-pushing and merging from Claude, as a second layer behind GitHub's rule on `main`.
- Staff edit content only. Templates, CSS, scripts and settings are handed to Carlos or Ryan.

## Consequences
- Each staff editor needs a GitHub account with write access to `ncydevo/website`, `gh` signed in, Node.js and a copy of the repository. Setup: `docs/editing-with-claude.md`.
- The `main` ruleset on GitHub must be active (pull request, one approval, the `check` status) for review to be enforced on GitHub itself.
- A visual editor (Pages CMS, Decap or similar) can be added later if editors need one without Claude; it would have to open pull requests too.
