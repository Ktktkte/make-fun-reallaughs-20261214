import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "My voice assistant heard 'call Mom' as 'call Tom,' so my ex's dad heard about the breakup before Mom did.";

function validateLine(candidate: string): string[] {
  const problems: string[] = [];
  const count = [...candidate].length;
  if (count < 1) problems.push("line is empty");
  if (count > 140) problems.push(`line is ${count} characters, over the 140 limit`);
  if (candidate.trim().length === 0 && count > 0) {
    problems.push("line is whitespace-only");
  }
  // Leading/trailing whitespace would silently inflate the byte count and
  // pad entry.txt, so reject it outright instead of trimming it away.
  if (candidate !== candidate.trim()) {
    problems.push("line has leading or trailing whitespace");
  }
  if (/[\r\n]/.test(candidate)) problems.push("line contains a newline");
  // Reject C0/C1 control characters (tab included): they are invisible in
  // most renderers and would corrupt a plain-text one-liner.
  if (/[\u0000-\u001f\u007f-\u009f]/.test(candidate)) {
    problems.push("line contains a control character");
  }
  return problems;
}

const problems = validateLine(line);
if (problems.length > 0) {
  console.error(`Invalid entry (${[...line].length} characters): ${problems.join("; ")}.`);
  process.exit(1);
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(scriptDir, process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(resolve(outputDir, "entry.txt"), line, "utf8");
