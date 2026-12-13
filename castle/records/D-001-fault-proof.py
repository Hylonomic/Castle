# Made with the Castle Method. castlemethod.org
# Fault proof for this repository's red slices: one deliberate fault per check, all tests run, file restored.
# Run from the repository root: python3 castle/records/D-001-fault-proof.py
import subprocess, re, sys, os
os.chdir(os.path.dirname(os.path.abspath(__file__)) + '/../..')
G='kit/castle-check.mjs'
M=[
 ('C-001',G,'console.log("Castle Method v" + METHOD_VERSION','console.log("Castle v" + METHOD_VERSION'),
 ('C-002',G,'if (src.length > 0 && !SLICE_LINE.test(messages)) {','if (false) {'),
 ('C-003',G,'if (locked.length > 0 && !messages.includes("Approved-Test-Change:")) {','if (false) {'),
 ('C-004',G,'if (redSrc.length > 0 && !specChanged && !messages.includes("Spec-Unchanged-Confirmed:")) {','if (false) {'),
 ('C-005',G,'for (const heading of CHARTER_HEADINGS) {','for (const heading of []) {'),
 ('C-006',G,'    if (!found.has(id)) {\n      log("ERROR", "Check " + id + " has no test",','    if (false) {\n      log("ERROR", "Check " + id + " has no test",'),
 ('C-007',G,'if (sha256(file) !== hash) {','if (false) {'),
 ('C-008',G,'observe = String(cfg.mode).toLowerCase() === "observe";','observe = false;'),
 ('C-009','kit/protect-paths.mjs','"Approved checks and specs are sealed so they cannot be weakened to make code pass. Explain what seems wrong and ask the owner to change it.");\n      process.exit(2);','"Approved checks and specs are sealed so they cannot be weakened to make code pass. Explain what seems wrong and ask the owner to change it.");\n      process.exit(0);'),
 ('C-010','LICENSE','Median E. Al Rawashdah','Someone Else'),
 ('C-011','docs/method/glossary.md','# Glossary','# Glossary\n\nBy Median E. Al Rawash'+'deh.'),
 ('C-017',G,'.filter((f) => !read(f).slice(0, 4000).includes(ATTRIBUTION_MARK));','.filter(() => false);'),
 ('C-018',G,'if (cfg.attribution === false) {','if (false) {'),
 ('C-019','kit/templates/record.md','castlemethod.org','example.org'),
 ('C-020','docs/method/glossary.md','# Glossary','# Glossary\n\nWorks with Co'+'pilot.'),
 ('C-021','mcp/server.mjs','"# " + MARK],','"// " + MARK],'),
 ('C-022',G,'cfg.dependencyApproval !== false && !messages.includes("Approved-Dependency:")','false'),
 ('C-023',G,'for (const m of messages.matchAll(APPROVAL_LINE)) {','for (const m of []) {'),
 ('C-024',G,'for (const heading of CHARTER_RECOMMENDED) {','for (const heading of []) {'),
 ('C-025',G,'return withoutOwnVersion(now) !== withoutOwnVersion(old);','return true;'),
 ('C-026',G,'&& !/^Fault proof:[ \\t]*\\S/m.test(text)) {','&& false) {'),
 ('C-027',G,'&& !ASSERTION.test(text)) {','&& false) {'),
]
rows=[]; ok=True
START=sys.argv[1] if len(sys.argv)>1 else 'C-000'
for cid,f,a,b in M:
    if cid < START: continue
    s=open(f).read()
    if s.count(a)!=1: print('NOT UNIQUE',cid,s.count(a)); ok=False; continue
    open(f,'w').write(s.replace(a,b))
    try:
        out=subprocess.run(['node','--test','tests/**/*.test.mjs'],capture_output=True,text=True,timeout=120).stdout
    finally:
        open(f,'w').write(s)
    failed=sorted(set(re.findall(r'^not ok \d+ - (C-\d{3})',out,re.M)))
    caught= cid in failed
    ok = ok and caught
    rows.append((cid,f,caught,failed))
    print(cid, 'CAUGHT' if caught else 'MISSED', failed)
print('ALL CAUGHT' if ok else 'SOME MISSED')
import json; json.dump(rows,open('/tmp/fp/rows.json','w'))
