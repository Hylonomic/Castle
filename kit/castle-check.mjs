#!/usr/bin/env node
/*
 * Name: Castle Gate
 * Copyright: Median E. Al Rawashdah (c) 2026. The Castle Method was created by Median.
 * Version: v1.30
 * Link: https://castlemethod.org
 * License: MIT. Keep this notice in all copies or substantial portions of this file.
 * Description: The gate of the Castle Method. Verifies the charter, the risk map, slice cards,
 *   check to test traceability, red tier spec discipline, sealed acceptance tests, sealed
 *   master references, approved dependency changes, and that every new source file carries
 *   the Castle attribution. Every approval claimed in commit text is surfaced for a human
 *   to confirm, because commit text alone is not authority.
 *   Exits 1 when an error is found in enforce mode. In observe mode (for existing projects)
 *   errors are reported as warnings.
 *
 * Modes:
 *   CI mode    compares CASTLE_BASE...HEAD (default origin/main).
 *   Local mode CASTLE_STAGED=1 checks staged files and the commit message in CASTLE_MSG_FILE.
 *
 * Logging toggles (1 = on, 0 = off):
 *   CASTLE_LOG_INFO default 0, CASTLE_LOG_WARN default 1, CASTLE_LOG_ERROR default 1
 *
 * Configuration: castle/config.json (optional)
 *   { "mode": "enforce" | "observe", "sourceDirs": ["src/"], "testDirs": ["tests/"],
 *     "lockedTestDirs": ["tests/acceptance/"], "attribution": true,
 *     "dependencyApproval": true }
 */
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const METHOD_VERSION = "1.3";
const AUTHOR = "Median E. Al Rawashdah";
const HOME = "https://castlemethod.org";
const ATTRIBUTION_MARK = "castlemethod.org";

const env = process.env;
const LOG = {
  INFO: (env.CASTLE_LOG_INFO || "0") === "1",
  WARN: (env.CASTLE_LOG_WARN || "1") === "1",
  ERROR: (env.CASTLE_LOG_ERROR || "1") === "1",
};
const BASE = env.CASTLE_BASE || "origin/main";
const STAGED = (env.CASTLE_STAGED || "0") === "1";

const CHARTER = "castle/charter.md";
const RISK = "castle/risk.txt";
const CONFIG = "castle/config.json";
const MASTER_LOCK = "castle/master.lock";
const SLICE_DIR = "castle/slices/";
const SPEC_DIR = "castle/specs/";
const CHARTER_RECOMMENDED = ["## Quality attributes", "## Assumptions"];
const DEPENDENCY_FILE = /(^|\/)(package\.json|package-lock\.json|npm-shrinkwrap\.json|yarn\.lock|pnpm-lock\.yaml|bun\.lockb?|requirements[^/]*\.txt|Pipfile(\.lock)?|pyproject\.toml|poetry\.lock|uv\.lock|go\.mod|go\.sum|Cargo\.toml|Cargo\.lock|Gemfile(\.lock)?|pom\.xml|build\.gradle(\.kts)?|gradle\.lockfile|composer\.(json|lock)|packages\.config|[^/]+\.csproj|Directory\.Packages\.props|Package\.swift|Package\.resolved|pubspec\.(yaml|lock)|mix\.(exs|lock))$/;
const JSON_MANIFEST = /(^|\/)(package\.json|composer\.json)$/;
const JSON_LOCK = /(^|\/)(package-lock\.json|npm-shrinkwrap\.json)$/;
const DEP_KEYS = ["dependencies", "devDependencies", "peerDependencies", "optionalDependencies",
  "bundleDependencies", "bundledDependencies", "overrides", "resolutions", "require", "require-dev",
  "replace", "conflict", "repositories"];
const ASSERTION = /assert|expect\s*\(|\.should\b|\bshould\s*\(|\bverify\s*\(|\bt\.(Error|Errorf|Fatal|Fatalf|Fail)\b|XCTAssert|EXPECT_|ASSERT_|\brequire\.|pytest\.raises|\braise\b|\bthrow\b|\bThen\b/;
const TEST_CODE = /\.(m?js|cjs|jsx|ts|tsx|py|rb|go|rs|java|kt|scala|swift|c|cc|cpp|cs|php|ex|exs|dart|feature)$/i;
const APPROVAL_LINE = /^(Approved-[A-Za-z-]+|Spec-Unchanged-Confirmed):[ \t]*(.*)$/gm;
const CHARTER_HEADINGS = ["## Mission", "## People", "## Needs", "## Scenarios",
  "## Success measures", "## Never events"];
const SLICE_FIELDS = ["ID:", "Tier:", "Needs:", "Checks:", "Status:"];
const VALID_TIERS = ["green", "yellow", "red"];
const CHECK_ID = /\bC-\d{3}\b/g;
const SLICE_LINE = /Slice:\s*S-\d{3}/;

let errorCount = 0;
let warnCount = 0;
let observe = false;

function log(level, msg, why) {
  let shown = level;
  if (level === "ERROR" && observe) {
    shown = "WARN";
  }
  if (shown === "ERROR") {
    errorCount += 1;
  } else if (shown === "WARN") {
    warnCount += 1;
  }
  const prefix = level === "ERROR" && observe ? "[WARN observe]" : "[" + shown + "]";
  if (LOG[shown]) {
    console.log(prefix + " " + msg + " | Why: " + why);
  }
}

function read(file) {
  return fs.readFileSync(file, "utf8");
}

function exists(file) {
  return fs.existsSync(file);
}

function git(args) {
  try {
    return execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  } catch (err) {
    const detail = err.stderr ? String(err.stderr).trim() : String(err.message);
    log("ERROR", "Git command failed: git " + args.join(" "),
      "The gatekeeper needs git history to see what changed. Git said: " + detail);
    return "";
  }
}

function walk(dir) {
  const out = [];
  if (!exists(dir)) {
    return out;
  }
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules" || entry.name === ".git") {
        continue;
      }
      out.push(...walk(full));
    } else if (entry.isFile()) {
      out.push(full.split(path.sep).join("/"));
    }
  }
  return out;
}

function loadConfig() {
  const defaults = { mode: "enforce", sourceDirs: ["src/"], testDirs: ["tests/"],
    lockedTestDirs: ["tests/acceptance/"], attribution: true };
  if (!exists(CONFIG)) {
    log("INFO", CONFIG + " not found, using defaults",
      "Without a config file the gate assumes source code lives in src/ and tests in tests/.");
    return defaults;
  }
  try {
    const parsed = JSON.parse(read(CONFIG));
    return Object.assign(defaults, parsed);
  } catch (err) {
    log("ERROR", CONFIG + " is not valid JSON",
      "The gate cannot know where source and tests live if the config cannot be parsed. Parser said: " + err.message);
    return defaults;
  }
}

function checkCharter() {
  if (!exists(CHARTER)) {
    log("ERROR", CHARTER + " is missing",
      "Step C (Charter) requires a charter so every slice can trace back to a real need.");
    return;
  }
  const text = read(CHARTER);
  for (const heading of CHARTER_HEADINGS) {
    if (!text.includes(heading)) {
      log("ERROR", "Charter lacks heading " + heading,
        "Each heading answers a question that agents and inspectors rely on. A missing heading means that question was never answered.");
    }
  }
  for (const heading of CHARTER_RECOMMENDED) {
    if (!text.includes(heading)) {
      log("WARN", "Charter has no " + heading + " section",
        heading === "## Quality attributes"
          ? "Systems fail in production on speed, availability, security and cost, not only on features. State measurable targets so checks can hold the system to them."
          : "Every plan rests on assumptions. Writing them down shows what to re-check when the world changes.");
    }
  }
  log("INFO", "Charter checked", "Confirms Step C is complete before any building is accepted.");
}

function pathInArea(file, area) {
  const root = path.posix.normalize(area).replace(/\/+$/, "");
  return root === "." || file === root || file.startsWith(root + "/");
}

function loadRisk(cfg) {
  const tiers = Object.create(null);
  if (!exists(RISK)) {
    log("ERROR", RISK + " is missing",
      "Step A (Assess) requires a risk map so the gate knows which areas need extra protection.");
    return tiers;
  }
  read(RISK).split(/\r?\n/).forEach((raw, index) => {
    const line = raw.trim();
    if (!line || line.startsWith("#")) {
      return;
    }
    const parts = line.split(/\s+/);
    if (parts.length !== 2 || !VALID_TIERS.includes(parts[0].toLowerCase())) {
      log("ERROR", RISK + " line " + (index + 1) + " is malformed: " + line,
        "Each line must be a tier (green, yellow or red) followed by one path, otherwise that area cannot be classified.");
      return;
    }
    const area = parts[1].replace(/\/+$/, "");
    const tier = parts[0].toLowerCase();
    if (VALID_TIERS.indexOf(tier) > VALID_TIERS.indexOf(tiers[area])) tiers[area] = tier;
  });
  for (const src of cfg.sourceDirs) {
    if (!exists(src) || !fs.statSync(src).isDirectory()) {
      continue;
    }
    for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
      if (!entry.isDirectory()) {
        continue;
      }
      const area = path.posix.join(src, entry.name);
      const covered = Object.keys(tiers).some((p) => pathInArea(area, p) || pathInArea(p, area));
      if (!covered) {
        log("WARN", area + " has no tier in " + RISK,
          "Classify source files here before changing them in enforce mode.");
      }
    }
  }
  log("INFO", "Risk map loaded with " + Object.keys(tiers).length + " entries",
    "The tiers decide which changes require a spec update.");
  return tiers;
}

function checkSlices() {
  const referenced = new Set();
  const files = walk(SLICE_DIR).filter((f) => /\/S-\d{3}[^/]*\.md$/.test(f)).sort();
  if (files.length === 0) {
    log("WARN", "No slice cards found",
      "Without slice cards, code cannot be traced to a need. Acceptable only before the first slice.");
  }
  for (const file of files) {
    const text = read(file);
    for (const field of SLICE_FIELDS) {
      if (!text.includes(field)) {
        log("ERROR", file + " lacks field " + field,
          "Each slice card must state ID, tier, needs, checks and status so the gate can link code to the charter.");
      }
    }
    const tier = text.match(/Tier:\s*(\w+)/);
    if (tier && !VALID_TIERS.includes(tier[1].toLowerCase())) {
      log("ERROR", file + " has invalid tier " + tier[1],
        "Only green, yellow and red are defined, so any other value leaves the required rigor unknown.");
    }
    const status = text.match(/Status:\s*(\w+)/);
    if (tier && tier[1].toLowerCase() === "red" && status && status[1].toLowerCase() === "done"
      && !/^Fault proof:[ \t]*\S/m.test(text)) {
      log("ERROR", file + " is a red slice marked done without a Fault proof line",
        "A sealed test protects you only if it can fail. Red slices must show each check catches a deliberate fault, by mutation testing or fault injection, and record where that evidence lives in a Fault proof: line.");
    }
    if (status && status[1].toLowerCase() !== "draft") {
      for (const id of text.match(CHECK_ID) || []) {
        referenced.add(id);
      }
    }
    log("INFO", "Slice card checked: " + file,
      "Confirms the card has every required field and records its check IDs.");
  }
  return referenced;
}

function checkTests(cfg, referenced) {
  const found = new Set();
  for (const dir of cfg.testDirs) {
    for (const file of walk(dir)) {
      let text = "";
      try {
        text = read(file);
      } catch (err) {
        log("INFO", "Skipped unreadable file " + file, "Only text files can contain check IDs.");
        continue;
      }
      const ids = text.match(CHECK_ID) || [];
      for (const id of ids) {
        found.add(id);
      }
      if (ids.length > 0 && TEST_CODE.test(file) && cfg.lockedTestDirs.some((d) => file.startsWith(d))
        && !ASSERTION.test(text)) {
        log("WARN", "Acceptance test " + file + " names " + [...new Set(ids)].join(", ") + " but contains no assertion",
          "A test with a check ID and nothing that can fail passes the gate and catches nothing. Traceability is not verification.");
      }
    }
  }
  for (const id of [...referenced].sort()) {
    if (!found.has(id)) {
      log("ERROR", "Check " + id + " has no test",
        "An approved slice promises this check, but no test carries its ID, so the promise is not being verified.");
    }
  }
  for (const id of [...found].sort()) {
    if (!referenced.has(id)) {
      log("WARN", "Test for " + id + " is not listed in any approved slice",
        "Orphan tests may be leftovers or belong to a draft slice. Link them or remove them.");
    }
  }
}

function sha256(file) {
  return createHash("sha256").update(fs.readFileSync(file)).digest("hex");
}

function checkMaster(files, messages) {
  if (!exists(MASTER_LOCK)) {
    log("INFO", "No master references declared",
      "Master references are optional. Create " + MASTER_LOCK + " to seal files that must never drift.");
    return;
  }
  for (const raw of read(MASTER_LOCK).split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) {
      continue;
    }
    const parts = line.split(/\s+/);
    if (parts.length !== 2) {
      log("ERROR", MASTER_LOCK + " has a malformed line: " + line,
        "Each line must be a sha256 fingerprint followed by one path.");
      continue;
    }
    const [hash, file] = parts;
    if (!exists(file)) {
      log("ERROR", "Master reference is missing: " + file,
        "A sealed master reference was deleted or moved. Restore it, or reseal with owner approval.");
      continue;
    }
    if (sha256(file) !== hash) {
      log("ERROR", "Master reference changed without resealing: " + file,
        "Master references are the protected source of truth. Restore the file, or have the owner run kit/master-seal.mjs and commit with Approved-Master-Change: reason.");
    }
  }
  if (files.includes(MASTER_LOCK) && !messages.includes("Approved-Master-Change:")) {
    log("ERROR", MASTER_LOCK + " changed without owner approval",
      "Resealing a master reference requires an Approved-Master-Change: reason line in the commit message, so every change to the source of truth is deliberate and visible.");
  }
}

const CODE_FILE = /\.(m?js|cjs|jsx|ts|tsx|mts|cts|py|rb|go|rs|java|kt|kts|scala|swift|c|h|cc|cpp|hpp|cs|php|sh|bash|zsh|ps1|lua|dart|r|sql|css|scss|sass|less|html|vue|svelte|astro|mq4|mq5|mqh|ex|exs|erl|hs|clj|fs|vb|pl|pm|tf|ya?ml|toml|ini)$/i;

function addedFiles() {
  const out = STAGED
    ? git(["diff", "--cached", "-z", "--name-only", "--diff-filter=A"])
    : git(["diff", "-z", "--name-only", "--diff-filter=A", BASE + "...HEAD"]);
  return out.split("\0").filter(Boolean);
}

function checkAttribution(cfg) {
  if (cfg.attribution === false) {
    log("WARN", "Attribution check is turned off in castle/config.json",
      "New source files are not checked for the Castle Method credit. The MIT License still requires the copyright notice in copies of the kit.");
    return;
  }
  const missing = addedFiles()
    .filter((f) => cfg.sourceDirs.some((d) => pathInArea(f, d)) && CODE_FILE.test(f) && exists(f))
    .filter((f) => !read(f).slice(0, 4000).includes(ATTRIBUTION_MARK));
  for (const f of missing) {
    log("ERROR", "New source file without the Castle attribution: " + f,
      "Every new source file built with the Castle Method starts with a one line comment: Made with the Castle Method. castlemethod.org. Ask the castle_attribution tool for the right comment syntax.");
  }
  log("INFO", "Attribution checked", "New source files must credit the Castle Method so its origin travels with the code.");
}

function changedFiles() {
  const out = STAGED
    ? git(["diff", "--cached", "--no-renames", "-z", "--name-only"])
    : git(["diff", "-z", "--no-renames", "--name-only", BASE + "...HEAD"]);
  return out.split("\0").filter(Boolean);
}

function commitMessages() {
  if (STAGED) {
    const file = env.CASTLE_MSG_FILE || "";
    if (file && exists(file)) {
      return read(file);
    }
    log("WARN", "No commit message file provided",
      "Local mode needs CASTLE_MSG_FILE to check the Slice line. Run this from the commit-msg hook.");
    return "";
  }
  return git(["log", BASE + "..HEAD", "--format=%B"]);
}

function existedBefore(file) {
  const ref = STAGED ? "HEAD" : BASE;
  const result = spawnSync("git", ["cat-file", "-e", ref + ":" + file], { stdio: "ignore" });
  return result.status === 0;
}

function parseJson(text) {
  try {
    return JSON.parse(text);
  } catch (err) {
    return null;
  }
}

function previousVersion(file) {
  const ref = STAGED ? "HEAD" : BASE;
  const result = spawnSync("git", ["show", ref + ":" + file], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  return result.status === 0 ? result.stdout : null;
}

function withoutOwnVersion(lock) {
  const copy = JSON.parse(JSON.stringify(lock));
  delete copy.name;
  delete copy.version;
  if (copy.packages && copy.packages[""]) {
    delete copy.packages[""].name;
    delete copy.packages[""].version;
  }
  return JSON.stringify(copy);
}

function dependenciesChanged(file) {
  if (!JSON_MANIFEST.test(file) && !JSON_LOCK.test(file)) {
    return true;
  }
  const before = previousVersion(file);
  const now = exists(file) ? parseJson(read(file)) : null;
  const old = before === null ? null : parseJson(before);
  if (!now || !old) {
    return true;
  }
  if (JSON_LOCK.test(file)) {
    return withoutOwnVersion(now) !== withoutOwnVersion(old);
  }
  const changed = DEP_KEYS.some((k) => JSON.stringify(now[k] || null) !== JSON.stringify(old[k] || null));
  if (!changed) {
    log("INFO", file + " changed outside its dependency sections",
      "Name, version, scripts and metadata are not packages, so no dependency approval is needed.");
  }
  return changed;
}

function checkChanges(cfg, tiers, files, messages) {
  const src = files.filter((f) => cfg.sourceDirs.some((d) => pathInArea(f, d)));
  const areas = Object.keys(tiers);
  for (const file of src) {
    if (!areas.some((area) => pathInArea(file, area))) {
      log("ERROR", file + " has no risk tier", "Classify this source path in " + RISK + ".");
    }
  }
  if (src.length > 0 && !SLICE_LINE.test(messages)) {
    log("ERROR", "Source changed without a Slice: S-xxx line in the commit message",
      "Every code change must name the slice it serves, otherwise it cannot be traced to a need or a check.");
  }
  const reds = Object.keys(tiers).filter((p) => tiers[p] === "red");
  const redSrc = src.filter((f) => reds.some((r) => pathInArea(f, r)));
  const specChanged = files.some((f) => f.startsWith(SPEC_DIR));
  if (redSrc.length > 0 && !specChanged && !messages.includes("Spec-Unchanged-Confirmed:")) {
    log("ERROR", "Red tier code changed without a spec update: " + redSrc.join(", "),
      "Red tier code must follow its spec. Update the spec first, or add Spec-Unchanged-Confirmed: reason, if behavior truly did not change.");
  }
  const locked = files.filter((f) => cfg.lockedTestDirs.some((d) => f.startsWith(d)) && existedBefore(f));
  if (locked.length > 0 && !messages.includes("Approved-Test-Change:")) {
    log("ERROR", "Existing acceptance tests changed: " + locked.join(", "),
      "Approved checks are sealed so an agent cannot weaken a test to make it pass. The owner must add Approved-Test-Change: reason, to the commit message.");
  }
  const deps = files.filter((f) => DEPENDENCY_FILE.test(f) && dependenciesChanged(f));
  if (deps.length > 0 && cfg.dependencyApproval !== false && !messages.includes("Approved-Dependency:")) {
    log("ERROR", "Dependency files changed without approval: " + deps.join(", "),
      "Every new or updated package is code you did not write and cannot see, and the main road for supply chain attacks. The owner must add Approved-Dependency: package and reason, to the commit message.");
  }
  for (const m of messages.matchAll(APPROVAL_LINE)) {
    log("WARN", "Approval claimed in commit text: " + m[1] + ": " + (m[2] || "(no reason given)"),
      "Anyone, including an agent, can type this line. It is not authority on its own. Confirm that a code owner approved this pull request before it merges.");
  }
  log("INFO", "Change set checked: " + files.length + " file(s)",
    "Confirms traceability, red tier spec discipline and acceptance test locks for this change.");
}

function main() {
  console.log("Castle Method v" + METHOD_VERSION + " by Median | Copyright (c) 2026 " + AUTHOR + ", MIT License | " + HOME);
  const cfg = loadConfig();
  observe = String(cfg.mode).toLowerCase() === "observe";
  if (observe) {
    console.log("Mode: observe. Problems are reported but do not block. Switch to enforce when the backlog is clear.");
  }
  checkCharter();
  const tiers = loadRisk(cfg);
  checkTests(cfg, checkSlices());
  const files = changedFiles();
  const messages = commitMessages();
  checkMaster(files, messages);
  checkChanges(cfg, tiers, files, messages);
  checkAttribution(cfg);
  if (errorCount > 0) {
    console.log("Castle gate FAILED with " + errorCount + " error(s) and " + warnCount + " warning(s).");
    process.exit(1);
  }
  console.log("Castle gate passed with " + warnCount + " warning(s).");
}

main();
