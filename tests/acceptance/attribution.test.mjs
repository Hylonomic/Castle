/*
 * Name: Castle Attribution Acceptance Tests
 * Copyright: Median E. Al Rawashdah (c) 2026. MIT License.
 * Version: v1.00
 * Link: https://castlemethod.org
 * License: MIT
 * Description: Proves the creator's name appears in every file that carries attribution, and
 *   that it is always spelled exactly "Median E. Al Rawashdah". Run with: npm test
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const NAME = "Median E. Al Rawashdah";
const SKIP = new Set(["node_modules", "dist", ".git", ".astro", "kit"]);
const TEXT = /\.(md|mjs|js|astro|css|json|txt|yml|yaml|sh)$|^(LICENSE|CODEOWNERS|commit-msg)$/;

const MUST_CARRY = [
  "LICENSE", "NOTICE.md", "README.md", "AGENTS.md",
  "kit/castle-check.mjs", "kit/protect-paths.mjs", "kit/master-seal.mjs",
  "kit/templates/AGENTS.md", "kit/templates/charter.md", "kit/templates/risk.txt",
  "kit/templates/config.json", "kit/templates/slice-card.md", "kit/templates/spec.md",
  "kit/templates/record.md", "kit/templates/commit-msg",
  "kit/templates/castle-ci.yml", "kit/templates/CODEOWNERS",
  "docs/method/README.md", "docs/method/charter.md", "docs/method/assess.md",
  "docs/method/seal.md", "docs/method/thin-slices.md", "docs/method/look-twice.md",
  "docs/method/etch.md", "mcp/README.md",
];

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(entry.name) && dir === ROOT) continue;
    if (entry.name === "node_modules" || entry.name === "dist" || entry.name === ".git") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (TEXT.test(entry.name)) out.push(full);
  }
  return out;
}

test("C-010 every attributed file names the creator exactly", () => {
  const missing = MUST_CARRY.filter((rel) => !fs.readFileSync(path.join(ROOT, rel), "utf8").includes(NAME));
  assert.deepEqual(missing, [], "These files lost the attribution to " + NAME);
});

test("C-011 the creator's name is never spelled any other way", () => {
  const files = walk(ROOT).concat(walk(path.join(ROOT, "kit")));
  const wrong = [];
  for (const file of files) {
    const text = fs.readFileSync(file, "utf8");
    const pattern = new RegExp("(\\S+\\s+)?(\\S+\\s+)?" + "Rawa" + "sh\\w*", "g");
    for (const m of text.matchAll(pattern)) {
      if (!m[0].endsWith("Al Rawashdah")) {
        wrong.push(path.relative(ROOT, file) + ": " + m[0].trim());
      }
    }
  }
  assert.deepEqual(wrong, [], "The name must always be written as " + NAME);
});

test("C-019 every template a project receives credits the Castle Method and castlemethod.org", () => {
  const dir = path.join(ROOT, "kit", "templates");
  const missing = fs.readdirSync(dir).filter((f) => !fs.readFileSync(path.join(dir, f), "utf8").includes("castlemethod.org"));
  assert.deepEqual(missing, [], "These templates lost the Castle credit");
  assert.match(fs.readFileSync(path.join(dir, "AGENTS.md"), "utf8"), /Made with the Castle Method\. castlemethod\.org/);
});

test("C-020 the method never names a specific agent product or vendor", () => {
  const banned = new RegExp("\\b(" + ["Cla" + "ude", "Anth" + "ropic", "Cod" + "ex", "Cur" + "sor", "Copi" + "lot", "Gem" + "ini", "Open" + "AI", "Chat" + "GPT", "Wind" + "surf"].join("|") + ")\\b", "i");
  const hits = walk(ROOT).concat(walk(path.join(ROOT, "kit")))
    .filter((f) => banned.test(fs.readFileSync(f, "utf8")))
    .map((f) => path.relative(ROOT, f));
  assert.deepEqual([...new Set(hits)], [], "Agent product names found");
});
