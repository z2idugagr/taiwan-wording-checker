#!/usr/bin/env node
import { check } from "./index.js";

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  console.log("Usage: taiwan-wording-checker [--json] <text>");
  console.log("       echo <text> | taiwan-wording-checker [--json]");
  console.log("Flags mainland wording in Taiwan Chinese copy and prints Taiwan suggestions.");
  console.log("Online version: https://locrank.com/checker/?utm_source=github&utm_medium=cli&utm_campaign=taiwan-wording-checker");
  process.exit(0);
}
const json = args.includes("--json");
const textArg = args.filter((a) => a !== "--json").join(" ");

async function readStdin() {
  let data = "";
  process.stdin.setEncoding("utf8");
  for await (const chunk of process.stdin) data += chunk;
  return data.trim();
}

const text = textArg || (process.stdin.isTTY ? "" : await readStdin());
if (!text) {
  console.error("No text given. Run with --help for usage.");
  process.exit(2);
}
const result = check(text);
if (json) {
  console.log(JSON.stringify(result, null, 2));
} else {
  console.log(`Score: ${result.score}/100`);
  if (result.hits.length === 0) {
    console.log("No mainland wording found in the official term list.");
  } else {
    for (const h of result.hits) {
      console.log(`- ${h.source_term} -> ${h.taiwan_term} (${h.category}: ${h.context})`);
    }
    console.log(`Fixed draft: ${result.fixed}`);
  }
  console.log("Term list is finite and context matters. Review every hit before publishing.");
}
