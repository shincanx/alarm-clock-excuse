// The Alarm Clock's Funniest Excuse — one-line excuse from a wind-up alarm clock.
// The program writes a single line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt) and also prints it to stdout.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Nobody wound me last night. I rang on fumes and gave up at 6:59.";

// The bounty gates entry.txt at 1-100 UTF-8 characters, one line: refuse
// to write anything that would fail the gate instead of submitting it.
const text = LINE.trim();
if (text.length < 1 || text.length > 100 || text.includes("\n")) {
  throw new Error(`entry line fails the 1-100 char gate: ${text.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
