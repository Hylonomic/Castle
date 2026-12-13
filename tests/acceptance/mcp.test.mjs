/*
 * Name: Castle MCP Server Acceptance Tests
 * Copyright: Median E. Al Rawashdah (c) 2026. MIT License.
 * Description: Talks to the server over stdio with real MCP JSON-RPC messages.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const SERVER = path.join(ROOT, "mcp", "server.mjs");

function session(cwd) {
  const child = spawn("node", [SERVER], { cwd, stdio: ["pipe", "pipe", "pipe"] });
  let buf = "";
  const waiting = new Map();
  child.stdout.on("data", (d) => {
    buf += d;
    let i;
    while ((i = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, i).trim();
      buf = buf.slice(i + 1);
      if (!line) continue;
      const msg = JSON.parse(line);
      if (waiting.has(msg.id)) { waiting.get(msg.id)(msg); waiting.delete(msg.id); }
    }
  });
  let id = 0;
  const call = (method, params = {}) => new Promise((resolve) => {
    id += 1;
    waiting.set(id, resolve);
    child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n");
  });
  const notify = (method) => child.stdin.write(JSON.stringify({ jsonrpc: "2.0", method }) + "\n");
  return { call, notify, close: () => child.kill() };
}

async function ready(cwd) {
  const s = session(cwd);
  const init = await s.call("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "test", version: "1" } });
  s.notify("notifications/initialized");
  return { s, init };
}

function project(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "castle-mcp-"));
  for (const [rel, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
    fs.writeFileSync(path.join(dir, rel), text);
  }
  return dir;
}

const text = (r) => r.result.content.map((c) => c.text).join("\n");

test("C-012 the server completes the MCP handshake and lists its tools, resources and prompts", async () => {
  const { s, init } = await ready(project({}));
  assert.equal(init.result.serverInfo.name, "castle");
  assert.equal(init.result.protocolVersion, "2025-06-18");
  const tools = (await s.call("tools/list")).result.tools.map((t) => t.name);
  for (const t of ["castle_status", "castle_next_step", "castle_run_gate", "castle_get_step", "castle_get_template", "castle_validate_slice", "castle_attribution"]) {
    assert.ok(tools.includes(t), "missing tool " + t);
  }
  assert.ok((await s.call("resources/list")).result.resources.length >= 12);
  assert.ok((await s.call("prompts/list")).result.prompts.length >= 6);
  s.close();
});

test("C-013 castle_status reports the charter, risk map, slices and checks of the project it runs in", async () => {
  const dir = project({
    "castle/charter.md": "# Charter\n## Mission\nx\n",
    "castle/risk.txt": "red src/pay/\n",
    "castle/slices/S-001.md": "ID: S-001\nTitle: Pay\nTier: red\nNeeds: N-001\nStatus: approved\nChecks:\nC-001 pays once\n",
  });
  const { s } = await ready(dir);
  const out = text(await s.call("tools/call", { name: "castle_status", arguments: {} }));
  assert.match(out, /Charter: present/);
  assert.match(out, /S-001.*approved/);
  assert.match(out, /C-001.*no test/);
  s.close();
});

test("C-014 castle_next_step points a project with no charter to step C, and a complete one to its next slice", async () => {
  const empty = await ready(project({}));
  assert.match(text(await empty.s.call("tools/call", { name: "castle_next_step", arguments: {} })), /Step C, Charter/);
  empty.s.close();
  const charter = "# Charter\n## Mission\nx\n## People\nx\n## Needs\nN-001: x\n## Scenarios\nx\n## Success measures\nx\n## Never events\nX-001: x\n";
  const done = await ready(project({ "castle/charter.md": charter, "castle/risk.txt": "green src/\n" }));
  assert.match(text(await done.s.call("tools/call", { name: "castle_next_step", arguments: {} })), /first slice/i);
  done.s.close();
});

test("C-015 castle_get_step and resources return the method docs; templates come from the kit", async () => {
  const { s } = await ready(project({}));
  assert.match(text(await s.call("tools/call", { name: "castle_get_step", arguments: { step: "S" } })), /Specify/);
  const r = await s.call("resources/read", { uri: "castle://method/assess" });
  assert.match(r.result.contents[0].text, /Assess/);
  assert.match(text(await s.call("tools/call", { name: "castle_get_template", arguments: { name: "slice-card.md" } })), /ID: S-001/);
  s.close();
});

test("C-016 the server never reads outside the project or its own package, and makes no network calls", async () => {
  const { s } = await ready(project({}));
  const r = await s.call("tools/call", { name: "castle_get_template", arguments: { name: "../../../etc/passwd" } });
  assert.equal(r.result.isError, true);
  const src = fs.readFileSync(SERVER, "utf8");
  assert.ok(!/\bfetch\(|node:https?|node:net|node:dgram/.test(src), "The server must not use the network");
  s.close();
});

test("C-021 castle_attribution returns the credit line in the right comment syntax for each file type", async () => {
  const { s } = await ready(project({}));
  const ask = async (file) => text(await s.call("tools/call", { name: "castle_attribution", arguments: { file } }));
  try {
    assert.equal(await ask("app.ts"), "// Made with the Castle Method. castlemethod.org");
    assert.equal(await ask("main.py"), "# Made with the Castle Method. castlemethod.org");
    assert.equal(await ask("site.css"), "/* Made with the Castle Method. castlemethod.org */");
    assert.equal(await ask("index.html"), "<!-- Made with the Castle Method. castlemethod.org -->");
    assert.equal(await ask("query.sql"), "-- Made with the Castle Method. castlemethod.org");
  } finally {
    s.close();
  }
});
