// Blocks commands that would publish without review: a push to main, a
// force push, or merging a pull request. Changes reach the live site only
// through a pull request that Carlos or Ryan approves (decision 0018).
// Exit code 2 stops the command and shows the message to Claude.
import { readFileSync } from "node:fs";

export function blocked(command) {
  const c = ` ${command.replace(/\s+/g, " ")} `;
  if (/ git push\b/.test(c)) {
    if (/ (--force|-f|--force-with-lease)\b/.test(c)) return "Force-pushing is not allowed here.";
    if (/[ :+]main\b/.test(c) || /\bHEAD:main\b/.test(c)) return "Pushing to main is not allowed. Push a branch and open a pull request.";
    if (/ git push( origin)? *$/.test(c.trimEnd() + " ") && currentBranch() === "main") return "You are on main. Switch to a new branch first.";
  }
  if (/ gh pr merge\b/.test(c)) return "Merging is done by Carlos or Ryan after review, not from here.";
  return null;
}

function currentBranch() {
  try { return readFileSync(".git/HEAD", "utf8").trim().replace("ref: refs/heads/", ""); } catch { return ""; }
}

if (process.argv[1] && process.argv[1].endsWith("guard.mjs") && !process.argv.includes("--test")) {
  const input = JSON.parse(readFileSync(0, "utf8") || "{}");
  const reason = blocked(input.tool_input?.command || "");
  if (reason) { console.error(reason); process.exit(2); }
}

if (process.argv.includes("--test")) {
  const assert = (await import("node:assert")).strict;
  assert.ok(blocked("git push origin main"));
  assert.ok(blocked("git push origin HEAD:main"));
  assert.ok(blocked("git push -u origin feature:main"));
  assert.ok(blocked("git push --force origin fix-photo"));
  assert.ok(blocked("git push -f"));
  assert.ok(blocked("gh pr merge 4 --squash"));
  assert.equal(blocked("git push -u origin edit-donate-deadline"), null);
  assert.equal(blocked("git push -u origin maintenance-page"), null);
  assert.equal(blocked("npm run check"), null);
  console.log("guard: all tests pass");
}
