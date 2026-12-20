---
title: Publishing
type: ops
sources:
  - AGENTS.md
  - .github/workflows/check.yml
  - docs/decisions/0011-check-is-the-gate.md
  - docs/decisions/0012-cloudflare-workers-hosting.md
  - docs/decisions/0020-pull-request-previews.md
  - wrangler.jsonc
updated: 2026-12-20
---

# Publishing

Branch → pull request into `main` → GitHub runs `npm run check` → Cloudflare
comments a preview link (0020) → a maintainer approves and merges → Cloudflare
deploys `main` a minute or two later (0012).

- **Branch rule "main"** (active, last changed 2026-12-14): pull request
  required, 1 approval, the `check` status passing, branch up to date, no
  force-push or deletion. Only Ryan (`rarneson`) can bypass it, and only for
  pull requests. A second ruleset, "Bypass", is disabled.
- **Self-approval:** GitHub never lets a PR's author approve it, so Carlos
  and Ryan approve each other's PRs. Repo auto-merge is off.
- **Before 2026-12-13** changes were pushed straight to `main`; pushing
  from Carlos's Mac needs the GitHub CLI login
  (`git -c credential.helper= -c "credential.helper=!gh auth git-credential" push …`).
- A failing check stops both the deploy and the preview (0011).
