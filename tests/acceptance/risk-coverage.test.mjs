// Made with the Castle Method. castlemethod.org
import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, copyFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
function evaluate(t, rules, files, mode = "enforce") {
  const dir = mkdtempSync(join(tmpdir(), "castle-risk-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const git = (...args) => execFileSync("git", args, { cwd: dir });
  git("init", "-q");
  mkdirSync(join(dir, "castle"));
  copyFileSync(join(root, "castle/charter.md"), join(dir, "castle/charter.md"));
  writeFileSync(join(dir, "castle/risk.txt"), rules);
  writeFileSync(join(dir, "castle/config.json"), JSON.stringify({ mode, sourceDirs: ["src/"] }));
  writeFileSync(join(dir, "message"), "Slice: S-007");
  for (const file of files) {
    mkdirSync(dirname(join(dir, file)), { recursive: true });
    writeFileSync(join(dir, file), "// Made with the Castle Method. castlemethod.org\n");
    git("add", "--", file);
  }
  const run = spawnSync(process.execPath, [join(root, "kit/castle-check.mjs")], {
    cwd: dir, encoding: "utf8", env: { ...process.env, CASTLE_STAGED: "1", CASTLE_MSG_FILE: "message" }
  });
  assert.ifError(run.error);
  return { status: run.status, log: run.stdout + run.stderr };
}

for (const [id, mode, status] of [["C-028", "enforce", 1], ["C-029", "observe", 0]]) {
  test(id + " reports the uncovered sibling file in " + mode, t => {
    const r = evaluate(t, "green src/payments/", ["src/payments/a.js", "src/reports/b.js"], mode);
    assert.equal(r.status, status, r.log);
    assert.match(r.log, /src\/reports\/b\.js[^\n]*(tier|classif|risk)|(?:tier|classif|risk)[^\n]*src\/reports\/b\.js/i);
  });
}
test("C-030 a similarly named sibling has no inherited tier", t => {
  const r = evaluate(t, "green src/pay", ["src/payroll/a.js"]);
  assert.equal(r.status, 1, r.log);
  assert.match(r.log, /src\/payroll\/a\.js/);
});
test("C-031 red applies regardless of entry order", t => {
  for (const rules of ["red src/\ngreen src/nested/", "green src/nested/\nred src/"]) {
    const r = evaluate(t, rules, ["src/nested/a.js"]);
    assert.equal(r.status, 1, r.log);
    assert.match(r.log, /Red tier code changed without a spec/i);
  }
});
test("C-032 covered code and documentation outside source pass", t => {
  for (const file of ["src/pay/a.js", "docs/guide.md"]) {
    const r = evaluate(t, "green src/pay", [file]);
    assert.equal(r.status, 0, r.log);
  }
});
