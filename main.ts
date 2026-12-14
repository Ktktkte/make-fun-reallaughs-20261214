import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "My voice assistant heard 'call Mom' as 'call Tom,' so my ex's dad heard about the breakup before Mom did.";

const count = [...line].length;
if (count < 1 || count > 140 || line.trim().length === 0 || /[\r\n]/.test(line)) {
  console.error(
    `Invalid entry: ${count} characters; must be 1-140 characters, not whitespace-only, and a single line.`,
  );
  process.exit(1);
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(scriptDir, process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(resolve(outputDir, "entry.txt"), line, "utf8");
