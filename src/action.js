import { realpathSync, statSync, readFileSync } from "node:fs";
import { resolve, relative, isAbsolute } from "node:path";
import { check } from "./index.js";

export function parseInputs(files, score) {
  if (typeof score !== "string" || !/^(?:100|[0-9]{1,2})$/.test(score.trim())) throw new Error("min-score must be an integer between 0 and 100");
  if (typeof files !== "string" || !files.trim()) throw new Error("files is required");
  const paths = files.trim().split(/\s+/);
  if (paths.length > 100) throw new Error("At most 100 files are supported");
  if (paths.some(p => isAbsolute(p) || p.startsWith("-") || p.split(/[\\/]/).some(part => part === "..") || /[^\p{L}\p{N}_./-]/u.test(p))) throw new Error("Use relative, literal file paths without spaces or special shell characters");
  return { paths, minScore: Number(score.trim()) };
}
export function evaluateFiles(workspace, paths, minScore) {
  const root = realpathSync(workspace);
  const results = paths.map(path => {
    const file = realpathSync(resolve(root, path));
    const rel = relative(root, file);
    if (isAbsolute(rel) || rel === ".." || rel.startsWith("../") || rel.startsWith("..\\")) throw new Error("File is outside the workspace");
    const stat = statSync(file);
    if (!stat.isFile() || stat.size > 5 * 1024 * 1024) throw new Error("Each input must be a regular file no larger than 5 MiB");
    return { file: path, score: check(readFileSync(file, "utf8")).score };
  });
  return { results, passed: results.every(r => r.score >= minScore) };
}
try {
  if (process.env.TWC_ACTION_RUN === "1") {
    const {paths, minScore} = parseInputs(process.env.TWC_FILES, process.env.TWC_MIN_SCORE);
    const { results, passed } = evaluateFiles(process.env.GITHUB_WORKSPACE || process.cwd(), paths, minScore);
    // Do not print file contents or matched words to shared CI logs.
    for (const result of results) console.log(JSON.stringify(result));
    if (!passed) { console.error("Quality gate failed"); process.exitCode = 1; }
  }
} catch (error) { console.error("Invalid quality gate input: " + error.message); process.exitCode = 2; }
