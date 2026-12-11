# 11 Site checks

**Status:** todo

## Goal
Give `npm run check` the power to tell a non-technical editor whether an edit broke something.

## Do
After building, check for:
- broken internal links and missing assets
- banned placeholder strings (lorem ipsum, "Grand Ventral", "+000", "07:00 - 22:00", qodeinteractive, qi-addons placeholder images), with Leadership's stand-in photo allowed on purpose
- missing alt text and page titles
- that every expected page path exists

Keep the output in plain English.

## Done when
`npm run check` passes on a clean build and fails with a clear message when one of these problems is planted.
