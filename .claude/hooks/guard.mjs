// Blocks commands that would publish without review: pushing to main, force
// or mirror/delete pushes, and merging pull requests. Changes reach the live
// site only through a pull request that Carlos or Ryan approves (0018).
// shortcut: this reads the command text, so a determined workaround (aliases,
// scripts, `sh -c`) can get past it. The real control is GitHub's ruleset on
// main; this only stops Claude from doing it by mistake.
// Exit code 2 stops the command and shows the message to Claude.
import { readFileSync } from "node:fs";

const SENSITIVE_API = /\/pulls\/\d+\/merge|\/merges\b|\/git\/refs|\/rulesets|\/branches\/[^\s/]+\/protection/;
const GIT_GLOBAL_WITH_VALUE = new Set(["-C", "-c", "--git-dir", "--work-tree", "--namespace", "--exec-path"]);

// Split on shell separators, then into words (quotes stripped).
function commands(line) {
  return line.split(/&&|\|\||;|\||\n|`|\$\(/).map(part =>
    (part.match(/"[^"]*"|'[^']*'|\S+/g) || []).map(w => w.replace(/^["']|["']$/g, "")));
}

function isMain(dest) {
  return dest.replace(/^\+/, "").replace(/^refs\/heads\//, "").replace(/^heads\//, "") === "main";
}

function checkGitPush(args) {
  // args: everything after "push"
  const positional = [];
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--") { positional.push(...args.slice(i + 1)); break; }
    if (/^--(force|force-with-lease|force-if-includes)\b/.test(a)) return "Force-pushing is not allowed here.";
    if (/^--(all|mirror|delete|branches|prune)\b/.test(a)) return `\`git push ${a}\` is not allowed here.`;
    if (/^-[a-zA-Z]+$/.test(a)) {
      if (a.includes("f")) return "Force-pushing is not allowed here.";
      if (a.includes("d")) return "Deleting branches on GitHub is not allowed here.";
      if (/[oe]$/.test(a)) i++; // -o <option>, takes a value
      continue;
    }
    if (a.startsWith("-")) { if (/^--(repo|receive-pack|exec|push-option)$/.test(a)) i++; continue; }
    positional.push(a);
  }
  const refspecs = positional.slice(1); // first one is the remote
  if (refspecs.length === 0 && currentBranch() === "main") return "You are on main. Switch to a new branch first.";
  for (const spec of refspecs) {
    if (spec.startsWith("+")) return "Force-pushing is not allowed here.";
    if (spec.startsWith(":")) return "Deleting branches on GitHub is not allowed here.";
    const dest = spec.includes(":") ? spec.slice(spec.indexOf(":") + 1) : spec;
    if (isMain(dest) || (dest === "HEAD" && currentBranch() === "main")) return "Pushing to main is not allowed. Push a branch and open a pull request.";
  }
  return null;
}

export function blocked(line) {
  for (let words of commands(line)) {
    while (words.length && /^(env|command|exec|nohup|time|sudo|xargs|nice|timeout|then|do|else|if|while|until|\{|\(|!|-\S+|\d+[smh]?)$|^\w+=/.test(words[0])) words = words.slice(1);
    const [cmd, ...rest] = words;
    if (cmd === "git" || cmd?.endsWith("/git")) {
      let i = 0;
      while (i < rest.length && rest[i].startsWith("-")) i += GIT_GLOBAL_WITH_VALUE.has(rest[i]) ? 2 : 1;
      if (rest[i] === "push") { const r = checkGitPush(rest.slice(i + 1)); if (r) return r; }
      if (rest[i] === "update-ref" && rest.slice(i + 1).some(isMain)) return "Changing main directly is not allowed.";
    }
    if (cmd === "gh" || cmd?.endsWith("/gh")) {
      const sub = rest.filter((a, i) => !a.startsWith("-") && !/^(-R|--repo|--hostname)$/.test(rest[i - 1] || ""));
      if (sub[0] === "pr" && sub[1] === "merge") return "Merging is done by Carlos or Ryan after review, not from here.";
      // The staff skills never need `gh api`: allow only a plain read (no method or field options at all).
      if (sub[0] === "api" && (sub[1] === "graphql" || rest.some(a => /^(-X|--method|-f|-F|--field|--raw-field|--input)(=|$)|^-X./.test(a)) || SENSITIVE_API.test(line)))
        return "GitHub API calls that change anything aren't allowed here.";
    }
  }
  return backstop(line);
}

// Fail closed: catch what the word-by-word parse might miss (sh -c "...", odd quoting).
function backstop(line) {
  const c = line.replace(/\s+/g, " ");
  if (/\bgit\b.*\bpush\b/.test(c)) {
    if (/(^|[\s:+'"\/])(refs\/)?(heads\/)?main(?![\w.\/-])/.test(c.slice(c.search(/\bpush\b/)))) return "Pushing to main is not allowed. Push a branch and open a pull request.";
    if (/\s(--force\S*|--mirror|--all|--delete|-[a-z]*[fd][a-z]*)(\s|$)|\s\+\S/.test(c)) return "That kind of push is not allowed here.";
  }
  if (/\bgh\b.*\bapi\b/.test(c) && SENSITIVE_API.test(c)) return "GitHub API calls that change anything aren't allowed here.";
  if (/\bgh\b.*\bpr\b.*\bmerge\b|mergePullRequest|updateRef|\bupdate-ref\b.*\bmain\b/.test(c)) return "Merging or moving main is done by Carlos or Ryan, not from here.";
  return null;
}

function currentBranch() {
  try { return readFileSync(".git/HEAD", "utf8").trim().replace("ref: refs/heads/", ""); } catch { return ""; }
}

if (process.argv.includes("--test")) {
  const assert = (await import("node:assert")).strict;
  for (const bad of [
    "git push origin main", "git push origin HEAD:main", "git push -u origin feature:main",
    "git push origin refs/heads/main", "git push origin HEAD:refs/heads/main", "git push origin heads/main",
    "git push origin +fix-photo", "git push -uf origin fix-photo", "git push --force origin fix-photo",
    "git push --force-with-lease", "git push -f", "git push --all origin", "git push --mirror origin",
    "git push --delete origin main", "git push origin :fix-photo", "git -C . push origin main",
    "git -c push.default=current push origin main", "npm run check && git push origin main",
    "env GIT_TRACE=1 git push origin main", "/usr/bin/git push origin main", "git push -- origin main",
    "gh pr merge 4 --squash", "gh api -X PUT repos/ncydevo/website/pulls/4/merge",
    "gh api repos/ncydevo/website/git/refs/heads/main -X PATCH", "git update-ref refs/heads/main HEAD",
    "gh -R ncydevo/website pr merge 4", "gh pr --repo ncydevo/website merge 4",
    "gh api graphql -f query='mutation { mergePullRequest(input:{pullRequestId:\"x\"}) { clientMutationId } }'",
    "gh api repos/ncydevo/website/merges -f base=main -f head=x", "gh api --method PUT repos/ncydevo/website/pulls/4/merge",
    "bash -c 'git push origin main'", "sh -c \"git push --force origin x\"", "if true; then git push origin main; fi",
    "gh api -X GET -X PUT repos/ncydevo/website/pulls/4/merge", "gh api -XPUT repos/x/y/pulls/4/merge",
    "gh api --method=PUT repos/x/y/pulls/4/merge", "gh api -X GET repos/x/y/rulesets", "gh api repos/x/y/branches/main/protection",
    "bash -c 'gh api -X PATCH repos/x/y/git/refs/heads/main'",
    "timeout 60 git push origin main", "echo x | xargs git push origin main", "{ git push origin main; }",
  ]) assert.ok(blocked(bad), `should block: ${bad}`);
  for (const ok of [
    "git push -u origin edit-donate-deadline", "git push -u origin maintenance-page", "git push origin mainly-photos",
    "npm run check", "git status", "gh pr create --base main --title x", "gh pr view 4", "git log --oneline main",
    "gh pr list --state all --limit 10", "gh pr view 4 --json mergeCommit", "gh api repos/ncydevo/website/pulls/4",
    "gh pr close 4 --delete-branch", "git revert --no-edit -m 1 abc123",
  ]) assert.equal(blocked(ok), null, `should allow: ${ok}`);
  console.log("guard: all tests pass");
} else if (process.argv[1]?.endsWith("guard.mjs")) {
  const input = JSON.parse(readFileSync(0, "utf8") || "{}");
  const reason = blocked(input.tool_input?.command || "");
  if (reason) { console.error(reason); process.exit(2); }
}
