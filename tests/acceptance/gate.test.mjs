/*
 * Name: Castle Gate Acceptance Tests
 * Copyright: Median E. Al Rawashdah (c) 2026. The Castle Method was created by Median.
 * Version: v1.00
 * Link: https://castlemethod.org
 * License: MIT
 * Description: Builds throwaway git repositories and proves that the gate passes good
 *   work and bounces each kind of bad work. Run with: node --test tests/
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const GATE = path.join(ROOT, "kit", "castle-check.mjs");
const HOOK = path.join(ROOT, "kit", "protect-paths.mjs");
const SEAL = path.join(ROOT, "kit", "master-seal.mjs");

const CHARTER = [
  "# Charter", "## Mission", "Castle.", "## People", "Knights.", "## Needs", "N-001: cross.",
  "## Scenarios", "Good day.", "## Success measures", "All cross.", "## Never events",
  "X-001: bridge never falls.", "",
].join("\n");
const SLICE = [
  "ID: S-001", "Title: Drawbridge", "Tier: red", "Needs: N-001", "Status: approved",
  "Checks:", "C-001 Given 10 knights, when they cross, then the bridge holds.", "",
].join("\n");

const MARK = "// Made with the Castle Method. castlemethod.org\n";

function sh(cwd, args) {
  return execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
}

function write(dir, rel, text) {
  const full = path.join(dir, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, text);
}

function makeRepo(extra = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "castle-"));
  sh(dir, ["init", "-q", "-b", "main"]);
  sh(dir, ["config", "user.email", "test@example.com"]);
  sh(dir, ["config", "user.name", "Test"]);
  const files = Object.assign({
    "castle/charter.md": CHARTER,
    "castle/risk.txt": "red src/bridge/\ngreen src/garden/\n",
    "castle/slices/S-001.md": SLICE,
    "castle/specs/S-001-spec.md": "Invariant: bridge holds 10 knights.\n",
    "tests/acceptance/bridge.test.js": "// C-001 bridge holds ten knights\n",
    "src/bridge/bridge.js": MARK + "export const strength = 10;\n",
    "src/garden/garden.js": MARK + "export const flowers = 3;\n",
  }, extra);
  for (const [rel, text] of Object.entries(files)) {
    write(dir, rel, text);
  }
  sh(dir, ["add", "-A"]);
  sh(dir, ["commit", "-q", "-m", "base"]);
  sh(dir, ["checkout", "-q", "-b", "feature"]);
  return dir;
}

function commit(dir, changes, message) {
  for (const [rel, text] of Object.entries(changes)) {
    write(dir, rel, text);
  }
  sh(dir, ["add", "-A"]);
  sh(dir, ["commit", "-q", "-m", message]);
}

function gate(dir) {
  const result = spawnSync("node", [GATE], {
    cwd: dir, encoding: "utf8",
    env: Object.assign({}, process.env, { CASTLE_BASE: "main", CASTLE_LOG_INFO: "0" }),
  });
  return { code: result.status, out: result.stdout + result.stderr };
}

function hook(dir, file) {
  const result = spawnSync("node", [HOOK], {
    cwd: dir, encoding: "utf8",
    input: JSON.stringify({ tool_input: { file_path: path.join(dir, file) } }),
    env: Object.assign({}, process.env, { CASTLE_PROJECT_DIR: dir }),
  });
  return { code: result.status, out: result.stderr };
}

test("C-001 good work with a Slice line passes and shows attribution", () => {
  const dir = makeRepo();
  commit(dir, { "src/garden/garden.js": "export const flowers = 4;\n" }, "More flowers\n\nSlice: S-001");
  const r = gate(dir);
  assert.equal(r.code, 0, r.out);
  assert.match(r.out, /Castle Method v1\.2 by Median \| Copyright \(c\) 2026 Median E\. Al Rawashdah, MIT License \| https:\/\/castlemethod\.org/);
});

test("C-002 source change without a Slice line is bounced", () => {
  const dir = makeRepo();
  commit(dir, { "src/garden/garden.js": "export const flowers = 5;\n" }, "No slice named");
  const r = gate(dir);
  assert.equal(r.code, 1, r.out);
  assert.match(r.out, /without a Slice/);
});

test("C-003 editing a sealed acceptance test is bounced unless the owner approves", () => {
  const dir = makeRepo();
  commit(dir, { "tests/acceptance/bridge.test.js": "// C-001 bridge holds one knight\n" }, "Easier\n\nSlice: S-001");
  assert.equal(gate(dir).code, 1);
  commit(dir, { "README.md": "x\n" }, "Owner\n\nSlice: S-001\nApproved-Test-Change: knights got lighter");
  assert.equal(gate(dir).code, 0);
});

test("C-004 red tier code change without a spec update is bounced", () => {
  const dir = makeRepo();
  commit(dir, { "src/bridge/bridge.js": "export const strength = 2;\n" }, "Weaker bridge\n\nSlice: S-001");
  const r = gate(dir);
  assert.equal(r.code, 1, r.out);
  assert.match(r.out, /Red tier code changed without a spec update/);
});

test("C-005 a charter missing a required heading is bounced", () => {
  const dir = makeRepo({ "castle/charter.md": "# Charter\n## Mission\nCastle.\n" });
  commit(dir, { "src/garden/garden.js": "export const flowers = 6;\n" }, "x\n\nSlice: S-001");
  const r = gate(dir);
  assert.equal(r.code, 1, r.out);
  assert.match(r.out, /Charter lacks heading/);
});

test("C-006 a promised check with no test is bounced", () => {
  const dir = makeRepo({ "tests/acceptance/bridge.test.js": "// no id here\n" });
  commit(dir, { "src/garden/garden.js": "export const flowers = 7;\n" }, "x\n\nSlice: S-001");
  const r = gate(dir);
  assert.equal(r.code, 1, r.out);
  assert.match(r.out, /Check C-001 has no test/);
});

test("C-007 a changed master reference is bounced until the owner reseals it", () => {
  const dir = makeRepo({ "docs/setup.md": "Master setup v1\n" });
  spawnSync("node", [SEAL, "docs/setup.md"], { cwd: dir, encoding: "utf8" });
  sh(dir, ["add", "-A"]);
  sh(dir, ["commit", "-q", "-m", "seal\n\nApproved-Master-Change: initial seal"]);
  commit(dir, { "docs/setup.md": "Master setup tampered\n" }, "Tamper\n\nSlice: S-001");
  const tampered = gate(dir);
  assert.equal(tampered.code, 1, tampered.out);
  assert.match(tampered.out, /Master reference changed without resealing/);
});

test("C-008 observe mode reports problems without blocking existing projects", () => {
  const dir = makeRepo({ "castle/config.json": JSON.stringify({ mode: "observe", sourceDirs: ["src/"] }) });
  commit(dir, { "src/garden/garden.js": "export const flowers = 8;\n" }, "No slice named");
  const r = gate(dir);
  assert.equal(r.code, 0, r.out);
  assert.match(r.out, /observe/);
});

test("C-009 the seal guard blocks edits to existing checks and master references", () => {
  const dir = makeRepo({ "docs/setup.md": "Master\n" });
  spawnSync("node", [SEAL, "docs/setup.md"], { cwd: dir, encoding: "utf8" });
  assert.equal(hook(dir, "tests/acceptance/bridge.test.js").code, 2);
  assert.equal(hook(dir, "tests/acceptance/new-check.test.js").code, 0);
  assert.equal(hook(dir, "docs/setup.md").code, 2);
  assert.equal(hook(dir, "castle/charter.md").code, 2);
  assert.equal(hook(dir, "src/garden/garden.js").code, 0);
});

test("C-017 a new source file without the Castle attribution is bounced; with it, it passes", () => {
  const dir = makeRepo();
  commit(dir, { "src/garden/pond.js": "export const fish = 2;\n" }, "Pond\n\nSlice: S-001");
  const bare = gate(dir);
  assert.equal(bare.code, 1, bare.out);
  assert.match(bare.out, /New source file without the Castle attribution: src\/garden\/pond\.js/);
  const fixed = makeRepo();
  commit(fixed, { "src/garden/pond.py": "# Made with the Castle Method. castlemethod.org\nfish = 2\n" }, "Pond\n\nSlice: S-001");
  assert.equal(gate(fixed).code, 0);
});

test("C-018 the attribution check can be turned off in castle/config.json, with a warning", () => {
  const dir = makeRepo({ "castle/config.json": JSON.stringify({ mode: "enforce", sourceDirs: ["src/"], attribution: false }) });
  commit(dir, { "src/garden/pond.js": "export const fish = 2;\n" }, "Pond\n\nSlice: S-001");
  const r = gate(dir);
  assert.equal(r.code, 0, r.out);
  assert.match(r.out, /Attribution check is turned off/);
});

test("C-022 a dependency change without Approved-Dependency is bounced; with it, it passes", () => {
  const dir = makeRepo();
  commit(dir, { "package.json": "{ \"dependencies\": { \"left-pad\": \"1.3.0\" } }\n" }, "Add a package\n\nSlice: S-001");
  const bare = gate(dir);
  assert.equal(bare.code, 1, bare.out);
  assert.match(bare.out, /Dependency files changed without approval: package\.json/);
  const ok = makeRepo();
  commit(ok, { "requirements.txt": "requests==2.32.3\n" }, "Add a package\n\nSlice: S-001\nApproved-Dependency: requests, for the booking API client");
  const r = gate(ok);
  assert.equal(r.code, 0, r.out);
});

test("C-023 every approval claimed in commit text is surfaced for a human to confirm", () => {
  const dir = makeRepo();
  commit(dir, { "tests/acceptance/bridge.test.js": "// C-001 bridge holds twelve knights\n" }, "Raise the bar\n\nSlice: S-001\nApproved-Test-Change: the owner raised the target");
  const r = gate(dir);
  assert.equal(r.code, 0, r.out);
  assert.match(r.out, /Approval claimed in commit text: Approved-Test-Change: the owner raised the target/);
  assert.match(r.out, /Confirm that a code owner approved this pull request/);
});

test("C-024 a charter without quality attributes or assumptions passes with a warning that says why", () => {
  const dir = makeRepo();
  const r = gate(dir);
  assert.equal(r.code, 0, r.out);
  assert.match(r.out, /Charter has no ## Quality attributes section/);
  assert.match(r.out, /Charter has no ## Assumptions section/);
});

test("C-025 a version bump in package.json and its lockfile needs no dependency approval; a new package still does", () => {
  const pkg = (v, deps) => JSON.stringify({ name: "castle-app", version: v, dependencies: deps }, null, 2) + "\n";
  const lock = (v, deps) => JSON.stringify({ name: "castle-app", version: v, lockfileVersion: 3,
    packages: { "": { name: "castle-app", version: v, dependencies: deps } } }, null, 2) + "\n";
  const deps = { "left-pad": "1.3.0" };
  const dir = makeRepo({ "package.json": pkg("1.0.0", deps), "package-lock.json": lock("1.0.0", deps) });
  commit(dir, { "package.json": pkg("1.1.0", deps), "package-lock.json": lock("1.1.0", deps) }, "Release 1.1.0\n\nSlice: S-001");
  const bump = gate(dir);
  assert.equal(bump.code, 0, bump.out);
  const more = { "left-pad": "1.3.0", "is-odd": "3.0.1" };
  commit(dir, { "package.json": pkg("1.1.0", more), "package-lock.json": lock("1.1.0", more) }, "Add a package\n\nSlice: S-001");
  const added = gate(dir);
  assert.equal(added.code, 1, added.out);
  assert.match(added.out, /Dependency files changed without approval: .*package\.json/);
  assert.match(added.out, /Dependency files changed without approval: .*package-lock\.json/);
});

test("C-026 a red slice marked done without a Fault proof line is bounced; with one, it passes", () => {
  const done = SLICE.replace("Status: approved", "Status: done");
  const bare = makeRepo({ "castle/slices/S-001.md": done });
  const r = gate(bare);
  assert.equal(r.code, 1, r.out);
  assert.match(r.out, /red slice marked done without a Fault proof line/);
  const proven = makeRepo({ "castle/slices/S-001.md": done + "Fault proof: castle/records/D-001.md, mutation score 100 percent on src/bridge/\n" });
  assert.equal(gate(proven).code, 0);
});

test("C-027 an acceptance test that names a check but contains no assertion is flagged as hollow", () => {
  const dir = makeRepo({ "tests/acceptance/bridge.test.js": "// C-001 bridge holds ten knights\ntest(\"C-001\", () => {});\n" });
  const r = gate(dir);
  assert.equal(r.code, 0, r.out);
  assert.match(r.out, /bridge\.test\.js names C-001 but contains no assertion/);
  const solid = makeRepo({ "tests/acceptance/bridge.test.js": "// C-001\ntest(\"C-001\", () => { assert.equal(strength, 10); });\n" });
  assert.doesNotMatch(gate(solid).out, /contains no assertion/);
});
