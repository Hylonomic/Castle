#!/usr/bin/env node
/*
 * Name: Castle Seal Guard
 * Copyright: Median E. Al Rawashdah (c) 2026. The Castle Method was created by Median.
 * Version: v1.00
 * Link: https://castlemethod.org
 * License: MIT. Keep this notice in all copies or substantial portions of this file.
 * Description: The seal guard of the Castle Method. Runs as a pre edit hook for any coding
 *   agent that supports hooks: it reads the pending edit as JSON on standard input and exits
 *   with code 2 to block it. New files in check and spec folders may be created; existing ones
 *   are sealed. Master references listed in castle/master.lock are always sealed.
 *   Set CASTLE_PROJECT_DIR when the agent does not start the hook in the project folder.
 *
 * Logging toggles (1 = on, 0 = off):
 *   CASTLE_LOG_INFO default 0, CASTLE_LOG_WARN default 1, CASTLE_LOG_ERROR default 1
 */
import fs from "node:fs";
import path from "node:path";

const env = process.env;
const LOG_INFO = (env.CASTLE_LOG_INFO || "0") === "1";
const LOG_WARN = (env.CASTLE_LOG_WARN || "1") === "1";
const LOG_ERROR = (env.CASTLE_LOG_ERROR || "1") === "1";

const LOCKED_IF_EXISTS = ["tests/acceptance/", "castle/specs/"];
const LOCKED_ALWAYS = ["castle/charter.md", "castle/risk.txt", "castle/config.json",
  "castle/master.lock", "kit/", ".github/", ".githooks/", "AGENTS.md"];

function log(enabled, level, msg, why) {
  if (enabled) {
    process.stderr.write("[" + level + "] " + msg + " | Why: " + why + "\n");
  }
}

function masterFiles(root) {
  const lock = path.join(root, "castle", "master.lock");
  if (!fs.existsSync(lock)) {
    return [];
  }
  return fs.readFileSync(lock, "utf8").split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"))
    .map((l) => l.split(/\s+/)[1])
    .filter(Boolean);
}

function decide(raw) {
  let data;
  try {
    data = JSON.parse(raw || "{}");
  } catch (err) {
    log(LOG_WARN, "WARN", "Hook input was not valid JSON",
      "The agent tool sent data the hook could not read, so the edit was not inspected. Allowing it; the CI gate still checks the result.");
    process.exit(0);
  }
  const input = data.tool_input || data.input || data;
  const target = (input && (input.file_path || input.path || input.file)) || "";
  if (!target) {
    log(LOG_INFO, "INFO", "No file path in tool call",
      "This tool call does not target a file, so there is nothing to protect.");
    process.exit(0);
  }
  const root = env.CASTLE_PROJECT_DIR || process.cwd();
  const abs = path.isAbsolute(target) ? target : path.join(root, target);
  const rel = path.relative(root, abs).split(path.sep).join("/");

  if (masterFiles(root).includes(rel)) {
    log(LOG_ERROR, "ERROR", "Blocked edit to master reference " + rel,
      "This file is sealed as a master reference. Only the owner may change and reseal it.");
    process.exit(2);
  }
  for (const locked of LOCKED_ALWAYS) {
    if (rel === locked || rel.startsWith(locked)) {
      log(LOG_ERROR, "ERROR", "Blocked edit to " + rel,
        "This file defines the charter, the risk map or the rules of the project. Only the owner may change it. Propose the change instead.");
      process.exit(2);
    }
  }
  for (const locked of LOCKED_IF_EXISTS) {
    if (rel.startsWith(locked) && fs.existsSync(abs)) {
      log(LOG_ERROR, "ERROR", "Blocked edit to approved file " + rel,
        "Approved checks and specs are sealed so they cannot be weakened to make code pass. Explain what seems wrong and ask the owner to change it.");
      process.exit(2);
    }
  }
  log(LOG_INFO, "INFO", "Allowed edit to " + rel,
    "The file is not sealed, or it is a new check or spec being created.");
  process.exit(0);
}

let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => { input += chunk; });
process.stdin.on("end", () => decide(input));
