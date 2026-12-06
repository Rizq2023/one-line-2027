// One Line, 2027 — a single prediction about AI agents in 2027.
// Writes exactly one line to /output/entry.txt, deterministically:
// no randomness, no input, no network, no clock.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "On 11 June 2027, an AI agent running a $2 billion hedge fund will lose $800 million in eleven minutes, blame a typo in its own prompt, and still charge its performance fee.";

// The bounty gate is 1-200 characters; fail loudly instead of shipping a bad line.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-200 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const path = join(outDir, "entry.txt");
writeFileSync(path, LINE + "\n", "utf8");
chmodSync(path, 0o644);
