// Site checks. Run with `npm run check` after every change.
//
// 1. Builds the site. If the build fails, explains the likely cause.
// 2. Checks the built site in _site/:
//    - every expected page exists, and gym rentals doesn't
//    - every internal link and image points at something that exists
//    - internal links use the new address (not an old, redirected one) and
//      end with a slash
//    - every page has a title (and a description, unless it's hidden from
//      search engines)
//    - every image has alt text (empty alt only where marked data-decorative)
//    - no leftover WordPress-theme placeholder text, and the old tax ID is gone
// 3. Lists "things to know" that don't fail the check: known content to-dos
//    and photos in src/images/ that no page uses.
//
// Output is plain English for editors. Exit code 1 means something must be fixed.

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, rmSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const SITE = "_site";
const problems = [];
const notes = [];
const problem = (where, what, fix) => problems.push({ where, what, fix });
// The page file an address comes from, so editors know which file to open.
const sourceFor = (url) =>
  [`src${url}index.md`, `src${url.replace(/\/$/, "")}.md`, `src${url}index.njk`, `src${url.replace(/\/$/, "")}.njk`, "src/404.md"]
    .find((f) => (url === "/404.html" ? f === "src/404.md" : existsSync(f)));
const note = (where, what) => notes.push({ where, what });

// ---------------------------------------------------------------------------
// The pages the site must have. Add a line here when you add a page.
const EXPECTED_PAGES = [
  "/",
  "/about-us/",
  "/about-us/story-mission/",
  "/our-approach/",
  "/about-us/community/",
  "/about-us/leadership/",
  "/about-us/our-founder/",
  "/about-us/volunteer/",
  "/our-programs/",
  "/our-programs/youth-programs/",
  "/our-programs/youth-programs/devo-team/",
  "/our-programs/youth-programs/parkyds/",
  "/our-programs/youth-programs/homeschool-homies/",
  "/our-programs/adult-programs/",
  "/support/",
  "/support/donate/",
  "/support/sponsor/",
  "/support/contact/",
];
// Pages that must NOT exist (see docs/decisions/0002).
const FORBIDDEN_PAGES = ["/about-us/gym-rentals/"];

// Text that must never appear: leftovers from the WordPress theme, and the
// wrong tax ID. Each entry: [what to search for, plain-English name].
const BANNED = [
  [/lorem ipsum/i, "theme placeholder text (“Lorem ipsum”)"],
  [/grand ventral/i, "the theme’s fake New York address"],
  [/\+\s?000|000 12 345/, "the theme’s fake phone number"],
  [/07:00\s*-\s*22:00/, "the theme’s fake opening hours"],
  [/qodeinteractive/i, "a link or image from the theme’s demo site"],
  [/qi-addons-for-elementor-placeholder/i, "a theme placeholder image"],
  [/ewp\.live/i, "a link to the old WordPress staging server"],
  [/82-1248278/, "the wrong tax ID (it’s 82-1248279)"],
  [/wp-content\//i, "a link to the old WordPress site’s files"],
];

// ---------------------------------------------------------------------------
// 1. Build
// Eleventy never deletes old output, so a deleted page would linger in _site/
// and pass. Clear out pages (but keep /img/, the slow-to-make photo versions)
// before building.
const clearPages = (dir) => {
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (path === join(SITE, "img")) continue;
    if (statSync(path).isDirectory()) clearPages(path);
    else if (/\.html$|^_redirects$/.test(name)) rmSync(path);
  }
};
clearPages(SITE);
try {
  execFileSync(join("node_modules", ".bin", "eleventy"), ["--quiet"], { stdio: "pipe", encoding: "utf8" });
} catch (error) {
  const output = `${error.stdout || ""}\n${error.stderr || ""}`;
  console.log("✗ The site didn't build, so nothing else was checked.\n");
  // Prefer the page being built ("from ./src/…"), then any src/ file mentioned.
  const file =
    output.match(/from "\.\/(src\/[^"]+)"/)?.[1] ||
    output.match(/template \.\/(src\/\S+)/)?.[1] ||
    output.match(/data file \.\/(src\/\S+)/)?.[1] ||
    output.match(/(src\/[\w./-]+\.(?:md|njk|json))/)?.[1];
  const line = output.match(/YAMLException: .*\((\d+):\d+\)/)?.[1] || output.match(/\(line (\d+) column/)?.[1];
  if (file) console.log(`  The problem is in: ${file}${line ? `, around line ${line}` : ""}\n`);
  if (/YAML|front matter|bad indentation|can not read|end of the stream|mapping/i.test(output)) {
    console.log("  Likely cause: the settings at the top of the page (between the --- lines) aren't");
    console.log("  laid out correctly. Check that:");
    console.log("   • indentation uses spaces, not tabs, and lines up with the lines around it");
    console.log("   • text containing ': ' (colon and space) or starting with * or \" is in quotes");
    console.log("     or in a | block (see docs/sections.md)");
  } else if (/template not found|sections\/[\w-]+\.njk/i.test(output)) {
    const type = output.match(/sections\/([\w-]+)\.njk/)?.[1];
    console.log(`  Likely cause: a section has type: ${type || "(unknown)"}, which isn't a section type.`);
    console.log("  The available types are listed in docs/sections.md.");
  } else if (/ENOENT|no such file|Input file contents/i.test(output) && /images\//.test(output)) {
    const img = output.match(/(src\/images\/[^\s'"]+)/)?.[1];
    console.log(`  Likely cause: a photo path points at a file that doesn't exist${img ? `: ${img}` : ""}.`);
    console.log("  Check the spelling, and that the photo is in src/images/.");
  } else if (/JSON|Unexpected token/i.test(output)) {
    console.log("  Likely cause: a data file in src/_data/ has a typo, often a missing or extra comma or quote.");
  }
  const lines = [...new Set(output.split("\n").map((l) => l.replace(/^\[11ty\]\s*/, "").trim()))]
    .filter((l) => l && !/^at |Fatal Error|^Problem writing|^Wrote \d|^Copied \d/.test(l))
    .slice(0, 5);
  if (lines.length) console.log("\n  Technical details (for an AI assistant or developer):\n" + lines.map((l) => "    " + l).join("\n"));
  process.exit(1);
}

// ---------------------------------------------------------------------------
// 2. Check the built site
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
const htmlFiles = walk(SITE).filter((f) => f.endsWith(".html"));
const pageUrl = (file) => "/" + relative(SITE, file).replace(/index\.html$/, "").replace(/\\/g, "/");
const exists = (url) => {
  const path = join(SITE, decodeURI(url));
  return existsSync(path) && (statSync(path).isFile() || existsSync(join(path, "index.html")));
};

// Old addresses that now redirect (src/_data/redirects.json).
const redirects = JSON.parse(readFileSync("src/_data/redirects.json", "utf8"));
const redirectedFrom = new Map(
  redirects
    .map((r) => [r.from.replace(/\/{2,}/g, "/").replace(/\/?$/, "/"), r.to])
    .filter(([from, to]) => from !== to), // slash-only variants are the page itself
);

for (const url of EXPECTED_PAGES) {
  if (!exists(url)) problem(url, "This page is missing from the site.", "Restore its file in src/ (the file path matches the address).");
}
for (const url of FORBIDDEN_PAGES) {
  if (exists(url)) problem(url, "This page exists but shouldn't (see docs/decisions/0002).", "Delete its file in src/.");
}

let linkCount = 0;
let imageCount = 0;
for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const url = pageUrl(file);
  const isRedirectStub = /http-equiv="refresh"/.test(html);
  const isHidden = /<meta name="robots" content="noindex">/.test(html);
  // Pages built from src/ are reported by address; style-guide etc. too.
  const source = sourceFor(url);
  const where = source ? `${url}  (file: ${source})` : url;

  // Title and description
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1].trim();
  if (!title) problem(where, "The page has no title.", "Add a `title:` line at the top of the page file.");
  if (!isHidden && !/<meta name="description" content="[^"]+">/.test(html)) {
    problem(where, "The page has no description for search results.", "Add a one-sentence `description:` line at the top of the page file.");
  }
  if (isRedirectStub) continue;

  // Links and image sources
  const refs = [
    ...[...html.matchAll(/\shref="([^"]*)"/g)].map((m) => ["link", m[1]]),
    ...[...html.matchAll(/\ssrc="([^"]*)"/g)].map((m) => ["image", m[1]]),
    ...[...html.matchAll(/\ssrcset="([^"]*)"/g)].flatMap((m) => m[1].split(",").map((s) => ["image", s.trim().split(/\s+/)[0]])),
  ];
  for (const [kind, raw] of refs) {
    if (!raw || /^(https?:|mailto:|tel:|#|data:)/.test(raw)) continue;
    const target = raw.replace(/[?#].*$/, "");
    if (!target.startsWith("/")) continue;
    if (kind === "link") linkCount++;
    if (!exists(target)) {
      problem(where, `A ${kind === "link" ? "link" : "photo or file"} points at ${target}, which doesn't exist.`,
        kind === "link" ? "Fix the address (pages end with a slash, like /support/donate/)." : "Check the file name and that the file is in src/.");
      continue;
    }
    if (kind === "link" && !/\.[a-z0-9]+$/i.test(target)) {
      if (!target.endsWith("/")) problem(where, `The link to ${target} is missing its final slash.`, `Change it to ${target}/`);
      else if (redirectedFrom.has(target)) problem(where, `A link uses the old address ${target}.`, `Change it to ${redirectedFrom.get(target)}`);
    }
  }

  // Alt text
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    imageCount++;
    const alt = tag.match(/\salt="([^"]*)"/);
    if (!alt || (!alt[1].trim() && !/\sdata-decorative/.test(tag))) {
      problem(where, "A photo on this page has no alt text (the description read aloud to people who can't see it).",
        "In the page file, find the photo whose `alt:` is blank or missing and write one sentence saying what it shows.");
    }
  }

  // Banned text, checked against what visitors see and the links/images used
  for (const [pattern, name] of BANNED) {
    if (pattern.test(html)) problem(where, `The page contains ${name}.`, "Find and remove it in the page file or in src/_data/.");
  }
  if (/nationalyouthdevelopment\.org/i.test(html)) note(where, "Contains an old nationalyouthdevelopment.org link or email (known; see docs/content-todo.md).");
}

// Leadership stand-in photos: allowed on purpose, but worth a reminder.
const team = JSON.parse(readFileSync("src/_data/team.json", "utf8"));
const standIns = team.filter((p) => p.photo && p.photo.includes("placeholder")).map((p) => p.name);
if (standIns.length) note("/about-us/leadership/", `Stand-in photo for ${standIns.join(", ")} (allowed for now; see docs/content-todo.md).`);

// TODO comments left in page files
for (const file of walk("src").filter((f) => /\.(md|njk)$/.test(f))) {
  const count = (readFileSync(file, "utf8").match(/TODO \((?:owner|content)\)/g) || []).length;
  if (count) note(file, `${count} TODO note${count > 1 ? "s" : ""} about content to fix (see docs/content-todo.md).`);
}

// Photos nobody uses
const used = new Set();
for (const file of walk("src").filter((f) => /\.(md|njk|json)$/.test(f))) {
  for (const m of readFileSync(file, "utf8").matchAll(/\/images\/[\w./-]+\.(?:jpe?g|png|webp)/gi)) used.add(m[0]);
}
const unused = walk("src/images").map((f) => "/" + relative("src", f).replace(/\\/g, "/")).filter((p) => !used.has(p));
if (unused.length) note("src/images/", `${unused.length} photo${unused.length > 1 ? "s aren't" : " isn't"} used on any page: ${unused.join(", ")}. Delete ${unused.length > 1 ? "them" : "it"} if not needed.`);

// ---------------------------------------------------------------------------
// 3. Report
const pages = htmlFiles.filter((f) => !/http-equiv="refresh"/.test(readFileSync(f, "utf8"))).length;
if (problems.length === 0) {
  console.log(`✓ All checks passed: ${pages} pages, ${linkCount} internal links, ${imageCount} images.`);
} else {
  // The same problem on many pages usually comes from a shared part (menu,
  // footer, a shared band), so group identical problems together.
  const groups = new Map();
  for (const p of problems) {
    const key = p.what + "\n" + p.fix;
    if (!groups.has(key)) groups.set(key, { ...p, places: [] });
    const places = groups.get(key).places;
    if (!places.includes(p.where)) places.push(p.where);
  }
  console.log(`✗ ${groups.size} problem${groups.size > 1 ? "s" : ""} to fix:\n`);
  for (const g of groups.values()) {
    if (g.places.length <= 3) console.log(`  • ${g.places.join("\n    ")}`);
    else {
      console.log(`  • On ${g.places.length} pages, for example ${g.places.slice(0, 2).map((w) => w.split("  ")[0]).join(" and ")}.`);
      console.log("    Because it's on many pages, it's probably in a shared part: the menu (src/_data/nav.json),");
      console.log("    the Register/Volunteer/Donate band (src/_data/actions.json), the footer, or another file in src/_data/.");
    }
    console.log(`    ${g.what}\n    How to fix: ${g.fix}\n`);
  }
}
if (notes.length) {
  console.log(`\nThings to know (these don't fail the check):`);
  for (const n of notes) console.log(`  • ${n.where}: ${n.what}`);
}
process.exit(problems.length ? 1 : 0);
