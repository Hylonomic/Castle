// Made with the Castle Method. castlemethod.org
import {test} from "node:test";
import assert from "node:assert/strict";
import {execFileSync,spawnSync} from "node:child_process";
import {mkdtempSync,mkdirSync,copyFileSync,writeFileSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {fileURLToPath} from "node:url";
const repo=fileURLToPath(new URL("../../",import.meta.url));
for(const root of ["./src/","."])test("C-028 classifies changed paths with source root "+root,t=>{
  const dir=mkdtempSync(join(tmpdir(),"castle-root-"));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  execFileSync("git",["init","-q"],{cwd:dir});
  for(const folder of ["castle","src"])mkdirSync(join(dir,folder));
  copyFileSync(join(repo,"castle/charter.md"),join(dir,"castle/charter.md"));
  writeFileSync(join(dir,"castle/config.json"),JSON.stringify({sourceDirs:[root]}));
  writeFileSync(join(dir,"castle/risk.txt"),"green ./src/covered/");
  writeFileSync(join(dir,"msg"),"Slice: S-007");
  writeFileSync(join(dir,"src/other.txt"),"data");
  execFileSync("git",["add","src/other.txt"],{cwd:dir});
  const r=spawnSync(process.execPath,[join(repo,"kit/castle-check.mjs")],{cwd:dir,encoding:"utf8",env:{...process.env,CASTLE_STAGED:"1",CASTLE_MSG_FILE:"msg"}});
  assert.equal(r.status,1,r.stdout+r.stderr);assert.match(r.stdout+r.stderr,/src\/other\.txt has no risk tier/);
});
