---
name: undo-change
description: Use when someone wants to take back a website change that is already live or waiting for review ("undo that", "put it back", "that was a mistake"). Closes a pending pull request or opens one that reverses a live change.
---

# Undo a change

1. **Find it.** Ask which change if it's unclear, then `gh pr list --state all --limit 10` and match by title or page.
2. **Not live yet** (pull request still open): say you'll withdraw it, then `gh pr close <number> --delete-branch` once they agree. Done.
3. **Already live** (merged):
   1. `git fetch origin` and `git switch -c undo-<short-name> origin/main`.
   2. `git revert --no-edit -m 1 <merge commit>` for a merged pull request (find it with `gh pr view <number> --json mergeCommit`). If the revert stops with a conflict, don't resolve it yourself: `git revert --abort` and hand off to Carlos or Ryan.
   3. Show the page in the preview so they see it's back to how it was, run `npm run check`, then follow `publish-change` with a title like `Undo: Donate deadline change`.
4. Never use `git reset --hard`, force-push or delete history.
