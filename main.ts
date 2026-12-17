// Night Shift Operator — retro-futuristic mission patch.
// The artwork is pre-rendered and shipped as entry.png next to this file;
// at runtime we only copy it to the output directory. Node stdlib only:
// no network, no fonts, no external packages.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

// Fail loudly (instead of a bare ENOENT from copyFileSync) if the shipped
// artwork is missing — that means the repo bundle is incomplete.
if (!existsSync(source)) {
  console.error(`error: entry.png not found next to main.ts (looked in ${here})`);
  process.exit(1);
}

// MAKEFUN_OUTPUT_DIR is set by the grader; fall back to /output for local runs.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const destination = join(outDir, "entry.png");
copyFileSync(source, destination);

console.log(`Night Shift Operator patch written to ${destination}`);
