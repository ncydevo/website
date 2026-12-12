# Content to-do

These are known problems with the site's *content*, not its code. They were carried over from the old WordPress site on purpose, so that the rebuild didn't change what the organization says. Fix each one by editing the page file, then delete it from this list.

## Needs the owner's decision

- **Adult Programs: the gym rentals card.** Gym rentals are going away, and `/about-us/gym-rentals/` now returns "page not found". The card's old "LEARN MORE" button linked there and has been removed. Replace the card or delete it: `src/our-programs/adult-programs.md` (look for `TODO (owner)`).
- **Leadership: stand-in photos.** Penny Rients, Christina Fanola, Dan Lind and Penelope Specker use the placeholder image. Add their photos to `src/images/team/` and update `src/_data/team.json`.

## Copy to fix

- **Contact page intro** repeats the Volunteer page ("We’re always looking for volunteers…"): `src/support/contact.md`.
- **Devo Team FAQ:**
  - "How do you choose applicants?" links to nationalyouthdevelopment.org.
  - The coaching answer shows info@nationalyouthdevelopment.org but links to director@ncydevo.org.
  - Typos, for example "you're rider".

  File: `src/our-programs/youth-programs/devo-team.md`.
- **"Coming soon":**
  - The "Read our stories" cards on Our Approach and Community: `src/our-approach.md`, `src/about-us/community.md`.
  - The Story & Mission timeline's 2023 entry ("Sedona trip"): `src/about-us/story-mission.md`.
- **Adult Programs: Coach Education and Training** has no link or details. The old "LEARN MORE AND REGISTER" button went nowhere.

## Changed during the rebuild (for the record)

- Tax ID corrected to 82-1248279 on Donate and Volunteer (they said …278).
- Internal links now use canonical addresses. For example, "Meet Our Leaders" goes to `/about-us/leadership/`.
- The Volunteer and Contact forms became email buttons (decision 0007).
- Theme demo content removed:
  - the "Adrenaline rush tour" gallery titles
  - the placeholder icons (the stats row keeps its five icons, at the owner's request)
- The stats row's numbers were confirmed real by the owner on 2026-12-11. The 25 is "years of combined coaching experience". They now live in `src/_data/stats.json`.
- NRTH DEVO's "Email info@ncydevo.org" now links to info@ (it pointed to nrthwerx@).
