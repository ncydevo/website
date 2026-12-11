# 10 Redirects and 404

**Status:** todo

## Goal
Keep old links working on any static host, and remove gym rentals on purpose.

## Do
- Write redirect stubs that work on any host: a meta refresh plus `rel=canonical`, generated from one data file. Redirect:
  - /story-mission/ → /about-us/story-mission/
  - /story-mission//leadership → /about-us/leadership/
  - /our-approach → /our-approach/
  - /our-programs/youth-programs//parkyds → /our-programs/youth-programs/parkyds/
  - /volunteer/ → /about-us/volunteer/
- Note in `AGENTS.md` that hosts with native redirects (Netlify `_redirects`, etc.) should get them generated from the same data file at go-live.
- Build a branded `404.html`. Don't create `/about-us/gym-rentals/`, so it 404s.

## Done when
Each old path lands on its canonical page, and gym-rentals shows the 404 page.
