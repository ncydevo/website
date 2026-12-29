# Wiki log

Append-only. Newest entries at the bottom. Heading format:
`## [YYYY-MM-DD] ingest|query|lint|decision | title`

Entries dated before 2026-12-20 were backfilled that day from the git
history, pull requests and decision records.

## [2026-12-11] decision | Rebuild ncydevo.org as an Eleventy static site
- Ryan charted 12 tickets and finished them the same day; decisions 0001–0012.
- Hosting on Cloudflare Workers (0012). See [Timeline](history/timeline.md).

## [2026-12-12] decision | Blue accent, gallery arrows, shared page ending
- Decisions 0013–0015 (Ryan). Rebuild plan moved out of the repo.

## [2026-12-12] ingest | Content pass against the old site
- Carlos matched each page's words to ncydevo.org; settled choices kept (tax ID, email links, stats labels).

## [2026-12-13] decision | Match the old site closely (0016), Roboto (0017)
- Visual pass on width, headings, header, footer, heroes. 0016 later withdrawn.

## [2026-12-13] decision | Header back to a white bar; PR check on main
- Ryan reverted the see-through header for contrast and added the check workflow (PR #1).

## [2026-12-17] decision | Loose fidelity until launch (0019); PR previews (0020)
- 0016 withdrawn. See [Fidelity to the old site](concepts/fidelity-to-old-site.md).

## [2026-12-20] decision | Adopt LLM Wiki pattern
- Added `wiki/`, `.claude/rules/llm-wiki.md` and `scripts/wiki-lint.py` from the workspace template; CLAUDE.md points at the rule.

## [2026-12-20] ingest | Backfill from the old site and git history
- Pages for overview, timeline, old WordPress site, fidelity, decisions, sections, design, publishing, old addresses.
- Flagged: open PRs #2 and #3 conflict with 0019.
