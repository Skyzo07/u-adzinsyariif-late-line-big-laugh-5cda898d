// Late Line, Big Laugh — entry program (Node 22, standard library only).
//
// Writes one short line — the funniest excuse for being late to work —
// to /output/entry.txt. The line is a fixed, deterministic string: no
// network, no randomness, nothing read from outside this repository.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse. A phone's overnight update silently shifting the clock is
// a modern, straight-faced lateness story a boss might actually hear —
// and the twist (waking up in a different time zone) lands inside the
// line itself, with no explanation needed.
const LINE =
  "My phone updated overnight and moved me to a different time zone.";

// Gate from the competition rules: /output/entry.txt must be UTF-8 text
// of 1 to 140 characters, not only whitespace, on a single line.
function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(LINE);
  // The grader provides /output; locally MAKEFUN_OUTPUT_DIR can point
  // elsewhere (e.g. an "out" folder) for a dry run.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  console.log(`wrote entry.txt (${LINE.length} characters)`);
}

main();
