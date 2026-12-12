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
- **About Us hero** says "Your support is critical to our mission…", fundraising wording that's also the Sponsor hero's line: `src/about-us/index.md`.
- **Volunteer page** ends with "What to know about giving", the donation list that's also on Donate: `src/about-us/volunteer.md`.
- **Homeschool Homies ages disagree:** the home page says 5–18, while the Homeschool Homies page and Youth Programs say 5–11. Files: `src/index.md`, `src/our-programs/youth-programs/homeschool-homies.md`, `src/our-programs/youth-programs/index.md`.
- **Femme Definition has two wordings.** The home page and Youth Programs say "This term is used to identify an inclusive, female-centered space…"; Devo Team, ParkYDs, Homeschool Homies and Adult Programs say "A welcoming space centered on female identity…". Pick one.
- **Story & Mission timeline:** the 2022 entry says "Home School Homies" (elsewhere "Homeschool Homies"), and the 2025 entry has straight quotes around "Femme": `src/about-us/story-mission.md`.
- **Devo Team:**
  - The FAQ lists "In a nutshell, being a Devo member gets you the following:" as a question.
  - The hero says "6th - 12th grade" with a hyphen; the home page uses "6th–12th".

  File: `src/our-programs/youth-programs/devo-team.md`.

## Changed during the rebuild (for the record)

- Tax ID corrected to 82-1248279 on Donate and Volunteer (they said …278).
- Internal links now use canonical addresses. For example, "Meet Our Leaders" goes to `/about-us/leadership/`.
- The Volunteer and Contact forms became email buttons (decision 0007).
- Theme demo content removed:
  - the "Adrenaline rush tour" gallery titles
  - the placeholder icons (the stats row keeps its five icons, at the owner's request)
- The stats row's numbers were confirmed real by the owner on 2026-12-11. The 25 is "years of combined coaching experience". They now live in `src/_data/stats.json`.
- NRTH DEVO's "Email info@ncydevo.org" now links to info@ (it pointed to nrthwerx@).
