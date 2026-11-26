// Till Firmware Do Us Part — make.fun entry
// Writes a single robot wedding vow (one sentence, under 200 characters)
// to /output/entry.txt.
//
// The vow (145 characters):
// "I promise to love you through every update, every crash, and every
// low-battery warning, and to keep rebooting beside you until my final
// shutdown."
//
// Why it works: the humour comes from the situation itself — a machine
// treating software updates, crashes and low-battery warnings as the
// "sickness and health" of its marriage. The tenderness is under the
// joke: "keep rebooting beside you" is a robot's way of saying "I will
// always come back to you", and "until my final shutdown" is its
// "till death do us part". It sounds like a machine speaking because
// every image is its own hardware and lifecycle: update, crash,
// low-battery warning, reboot, shutdown. One sentence, nothing spare.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "I promise to love you through every update, every crash, and every low-battery warning, and to keep rebooting beside you until my final shutdown.";

// The checked-in entry.txt lives next to this file; resolve it from an
// absolute path derived from import.meta.url and require it to match.
const HERE = fileURLToPath(new URL(".", import.meta.url));
const repoEntry = readFileSync(join(HERE, "entry.txt"), "utf8").trimEnd();
if (repoEntry !== ENTRY) {
  throw new Error("entry.txt in the repo does not match the vow in main.ts");
}

if ([...ENTRY].length < 1 || [...ENTRY].length > 200) {
  throw new Error(`entry is ${[...ENTRY].length} chars, must be 1-200`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.trim().split(/[.!?]+/).filter(Boolean).length !== 1) {
  throw new Error("entry must be a single sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${[...ENTRY].length}-char entry to ${outPath}`);
