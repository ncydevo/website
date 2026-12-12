# 0007 Email links instead of contact forms (for now)

**Date:** 2026-12-11 · **Status:** Accepted

## Context
The WordPress Volunteer and Contact pages used Contact Form 7, which posts to WordPress. A static site has no server to receive a form.

## Decision
Replace both forms with a short invitation and a button linking to `mailto:info@ncydevo.org`. The Volunteer button's email has its subject filled in.

## Consequences
- Nothing to run, maintain or protect from spam.
- Some visitors prefer a form to opening their email app. If that matters, add a hosted form service such as Formspree, Basin or Netlify Forms (depending on the host). The form's markup lives in one new section type, and you record the choice in a new decision.
