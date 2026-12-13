#!/usr/bin/env node
/*
 * Name: Castle Master Seal
 * Copyright: Median E. Al Rawashdah (c) 2026. The Castle Method was created by Median.
 * Version: v1.00
 * Link: https://castlemethod.org
 * License: MIT. Keep this notice in all copies or substantial portions of this file.
 * Description: Seals master reference files by writing their sha256 fingerprints to
 *   castle/master.lock. Run by the human owner only. Usage:
 *     node kit/master-seal.mjs                 reseal every file already in the lock
 *     node kit/master-seal.mjs path/to/file    add or reseal a specific file
 *   Commit the result with: Approved-Master-Change: reason
 *
 * Logging toggles (1 = on, 0 = off):
 *   CASTLE_LOG_INFO default 1, CASTLE_LOG_WARN default 1, CASTLE_LOG_ERROR default 1
 */
import { createHash } from "node:crypto";
import fs from "node:fs";

const env = process.env;
const LOG = {
  INFO: (env.CASTLE_LOG_INFO || "1") === "1",
  WARN: (env.CASTLE_LOG_WARN || "1") === "1",
  ERROR: (env.CASTLE_LOG_ERROR || "1") === "1",
};
const LOCK = "castle/master.lock";

function log(level, msg, why) {
  if (LOG[level]) {
    console.log("[" + level + "] " + msg + " | Why: " + why);
  }
}

function fingerprint(file) {
  return createHash("sha256").update(fs.readFileSync(file)).digest("hex");
}

const header = [];
const files = [];
if (fs.existsSync(LOCK)) {
  for (const raw of fs.readFileSync(LOCK, "utf8").split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) {
      continue;
    }
    if (line.startsWith("#")) {
      header.push(line);
      continue;
    }
    const file = line.split(/\s+/)[1];
    if (file && !files.includes(file)) {
      files.push(file);
    }
  }
}
for (const arg of process.argv.slice(2)) {
  if (!files.includes(arg)) {
    files.push(arg);
  }
}
if (header.length === 0) {
  header.push("# Castle master references. Sealed by the owner. Do not edit by hand.");
  header.push("# Reseal with: node kit/master-seal.mjs   Commit with: Approved-Master-Change: reason");
}

let failed = false;
const lines = [...header];
for (const file of files) {
  if (!fs.existsSync(file)) {
    log("ERROR", "Cannot seal missing file " + file,
      "A master reference must exist on disk before it can be fingerprinted.");
    failed = true;
    continue;
  }
  lines.push(fingerprint(file) + "  " + file);
  log("INFO", "Sealed " + file, "Its fingerprint now defines the approved version of this master reference.");
}
if (failed) {
  process.exit(1);
}
fs.mkdirSync("castle", { recursive: true });
fs.writeFileSync(LOCK, lines.join("\n") + "\n");
log("INFO", "Wrote " + LOCK + " with " + files.length + " master reference(s)",
  "Commit this file with an Approved-Master-Change: line so the gate accepts the new seal.");
