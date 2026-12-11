// Post-build site checks. Run with `npm run check`, which builds first.
// Ticket 11 adds the real checks: links, assets, placeholder text, alt text, expected pages.
import { existsSync } from "node:fs";

if (!existsSync("_site/index.html")) {
  console.error("✗ The build didn't produce _site/index.html.");
  process.exit(1);
}
console.log("✓ Build output exists. (Full checks are coming in ticket 11.)");
