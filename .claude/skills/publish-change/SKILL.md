---
name: publish-change
description: Use when someone is happy with a website change in the preview and wants it live ("looks good", "publish it", "send it"). Runs the site check, opens a pull request with screenshots for Carlos or Ryan to approve, then confirms when it's live.
---

# Publish a change

Nothing goes live from here. A pull request goes to Carlos or Ryan; when one of them approves and merges it, Cloudflare puts it live within a few minutes. Never push to `main` and never merge (a hook blocks both).

1. **Check.** `npm run check` must pass. If it fails, fix it first (see `edit-site`).
2. **Review the change yourself.** `git status` and `git diff`: only the files this request needed, no stray edits, no secrets or personal data beyond what's meant to be public.
3. **Screenshot** the changed part of each page in the preview pane, for the description.
4. **Commit.** `git add` the changed files by name (not `-A`), then commit with a plain one-line message saying what visitors will see: `Donate: deadline is now January 10`.
5. **Push the branch and open the pull request:**
   - `git push -u origin <branch>`
   - `gh pr create --base main --title "<same as the commit>" --body "<what changed, which page(s), the preview address of each page, and who asked>"`
   - Add `--reviewer carlosvl,rarneson`.
6. **Tell them** in two lines: the link to the pull request, and that Carlos or Ryan will review it; it goes live a few minutes after it's approved.
7. **Later**, if they ask whether it's live: `gh pr view <number>` shows if it's merged; then open the live page (`https://ncydevo.org` plus the address) and check the change is there.

If `git push` or `gh` says they're not signed in or don't have access, stop and say: "Your GitHub access isn't set up yet. Carlos or Ryan can fix that." Don't try other ways to publish.
