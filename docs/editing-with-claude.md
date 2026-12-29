# Editing the website with Claude

For NCYD staff. You ask Claude for a change in plain words, watch the page change in a preview, and say when it looks right. Carlos or Ryan approves it, and it goes live a few minutes later. You never need to touch code or GitHub yourself.

## What you can ask for
- "Change the NRTH DEVO application deadline to January 10."
- "Add this photo to the Donate page." (drag the photo into the chat)
- "Add Maya Lopez to the Youth Board. Here's her photo."
- "The second button on the home page should say Register Now."
- "Fix the typo in the Community page quote."
- "Is my change about the deadline live yet?"
- "Undo my last change."

Claude shows each change in the preview and asks "Does this look right?" Say what to adjust, or "Looks good, publish it." Claude then sends it for review and gives you a link.

Some things Claude will hand to Carlos or Ryan instead of doing: the site's design (colors, fonts, layout), how pages are built, and settings. Changes to the address, email or tax ID, and anything shown on every page, Claude will double-check with you first.

## Tips
- One change at a time works best. Finish or publish one before starting the next.
- To point at something, say the page and what it says ("the paragraph that starts *Our shared passion*"), or describe where it is in the preview.
- Photos: send the original, not a screenshot. Claude shrinks it and asks you to confirm the description it writes for people who can't see it.
- Mistakes are fine. Nothing goes live until it's approved, and anything live can be undone.

## One-time setup (with Carlos or Ryan, about 30 minutes)
1. **GitHub:** create a free account at github.com and send your username to Carlos or Ryan; they add you to `ncydevo/website`.
2. **Claude Desktop:** install it, sign in with your NCYD account and open the **Code** tab.
3. **Tools:** in the Code tab, ask Claude: "Install Node.js and the GitHub CLI, then sign me in to GitHub." Follow its steps; signing in opens a browser page where you approve it.
4. **The website:** ask Claude: "Clone github.com/ncydevo/website into my Documents folder and run npm install." Then open that folder as the project.
5. **Try it:** ask "Show me the home page in the preview." You should see the site in the browser pane.

## For Carlos and Ryan
- Changes arrive as pull requests with screenshots, assigned to you both. Check the preview addresses in the description, approve, and merge. GitHub runs `npm run check` first.
- The rules Claude follows for staff are in `AGENTS.md` ("Editing for staff") and `.claude/skills/`. The guard in `.claude/hooks/guard.mjs` blocks pushing to `main` and merging. Background: decision 0018.
