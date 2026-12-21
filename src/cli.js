#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { check } from "./index.js";
const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  console.log("Usage: taiwan-wording-checker [--json] [--min-score N] <text>");
  console.log("       taiwan-wording-checker [--json] [--min-score N] --files <file...>");
  console.log("Score: LocRank Quality Score lqs-v1 (100 - S1*10 - S2*4 - S3*1). Exit 1 below --min-score.");
  console.log("Online: https://locrank.com/en/checker/?utm_source=github&utm_medium=cli&utm_campaign=taiwan-wording-checker");
  process.exit(0);
}
const json = args.includes("--json");
let minScore = null;
const msIdx = args.indexOf("--min-score");
if (msIdx !== -1) { const raw = args[msIdx + 1]; minScore = Number(raw); if (!raw || !/^(?:100|[0-9]{1,2})$/.test(raw)) { console.error("--min-score needs an integer from 0 to 100"); process.exit(2); } }
const filesIdx = args.indexOf("--files");
let inputs = [];
if (filesIdx !== -1) {
  const files = args.slice(filesIdx + 1).filter((a) => !a.startsWith("--"));
  if (!files.length) { console.error("--files needs at least one file"); process.exit(2); }
  inputs = files.map((f) => ({ name: f, text: readFileSync(f, "utf8") }));
} else {
  const drop = new Set(["--json"]);
  if (msIdx !== -1) { drop.add("--min-score"); drop.add(args[msIdx + 1]); }
  let text = args.filter((a) => !drop.has(a)).join(" ");
  if (!text && !process.stdin.isTTY) { process.stdin.setEncoding("utf8"); for await (const c of process.stdin) text += c; text = text.trim(); }
  if (!text) { console.error("No text given. Run with --help for usage."); process.exit(2); }
  inputs = [{ name: "(text)", text }];
}
let worst = 100;
const results = inputs.map(({ name, text }) => { const r = check(text); worst = Math.min(worst, r.score); return { file: name, ...r }; });
if (json) console.log(JSON.stringify(filesIdx !== -1 ? results : results[0], null, 2));
else {
  for (const r of results) {
    console.log(r.file + ": LocRank Quality Score " + r.score + "/100 (" + r.band + ", lqs-v1)");
    if (!r.hits.some((h) => h.counts_toward_score !== false)) console.log("  No mainland wording found in the official term list.");
    for (const h of r.hits) console.log("  - " + h.source_term + " -> " + h.taiwan_term + " (" + h.severity + (h.counts_toward_score === false ? ", context hint, not scored" : "") + ": " + h.category + ")");
  }
  console.log("Term list is finite and context matters. Review every hit before publishing.");
  console.log("Methodology: https://locrank.com/quality-score/");
}
if (minScore !== null && worst < minScore) { console.error("Quality gate failed: worst score " + worst + " < min-score " + minScore); process.exit(1); }
