import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, rmSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { parseInputs, evaluateFiles } from "../src/action.js";
const cli = fileURLToPath(new URL("../src/cli.js", import.meta.url));
const action = fileURLToPath(new URL("../src/action.js", import.meta.url));
const run = (file, args = [], options = {}) => spawnSync(process.execPath,[file,...args],{encoding:"utf8",...options});
test("CLI JSON, threshold and stdin", () => {
  const result = run(cli,["--json","搜索用戶"]);
  assert.equal(result.status,0);
  assert.equal(JSON.parse(result.stdout).score,92);
  assert.equal(run(cli,["--min-score","95","搜索用戶"]).status,1);
  assert.equal(run(cli,["--min-score","101","搜尋使用者"]).status,2);
  assert.equal(run(cli,["--min-score","-1","搜尋使用者"]).status,2);
  assert.equal(JSON.parse(run(cli,["--json"],{input:"登錄"}).stdout).fixed,"登入");
});
test("action validates literal paths and threshold without executing shell syntax", () => {
  assert.deepEqual(parseInputs("README.md docs/zh-tw.md","85"),{paths:["README.md","docs/zh-tw.md"],minScore:85});
  for(const p of ["/etc/passwd","../outside","--help","$(touch injected)", "a;touch", "a|cat"]) assert.throws(()=>parseInputs(p,"85"));
  for(const s of ["101","-1","85;echo x","85.5","NaN",""]) assert.throws(()=>parseInputs("README.md",s));
});
test("action reads only workspace files and returns pass/fail/error", () => {
  const workspace=mkdtempSync(join(tmpdir(),"twc-workspace-"));
  const outside=mkdtempSync(join(tmpdir(),"twc-outside-"));
  try {
    writeFileSync(join(workspace,"clean.md"),"搜尋使用者");
    writeFileSync(join(workspace,"flag.md"),"搜索用戶");
    writeFileSync(join(outside,"secret.md"),"synthetic");
    symlinkSync(join(outside,"secret.md"),join(workspace,"link.md"));
    assert.equal(evaluateFiles(workspace,["clean.md"],95).passed,true);
    assert.equal(evaluateFiles(workspace,["flag.md"],95).passed,false);
    assert.throws(()=>evaluateFiles(workspace,["link.md"],95));
    const env={...process.env,GITHUB_WORKSPACE:workspace,TWC_ACTION_RUN:"1",TWC_MIN_SCORE:"95"};
    assert.equal(run(action,[],{env:{...env,TWC_FILES:"clean.md"}}).status,0);
    assert.equal(run(action,[],{env:{...env,TWC_FILES:"flag.md"}}).status,1);
    assert.equal(run(action,[],{env:{...env,TWC_FILES:"link.md"}}).status,2);
    assert.equal(run(action,[],{env:{...env,TWC_FILES:"$(touch injected)"}}).status,2);
  } finally { rmSync(workspace,{recursive:true,force:true}); rmSync(outside,{recursive:true,force:true}); }
});
