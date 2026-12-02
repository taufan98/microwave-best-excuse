// The Microwave's Best Excuse — make.fun bounty
// u-bussines-alfie-the-microwave-s-best-excuse-d1275488
//
// Writes one line (max 280 characters): the funniest excuse a microwave
// gives when it stops heating food but keeps spinning.
//
// The line: deadpan, in the appliance's own voice, one specific detail
// (the plate asked first), single sentence, kitchen friendly.
//
// The gate the house scorer enforces: /output/entry.txt must be UTF-8
// text of 1 to 280 characters, not only white space. We check that here
// first and fail loudly rather than ship a line the gate would refuse.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I heated the plate, not the food — the plate asked first, and it never once complained about the wait.";

// Gate check, mirroring the house scorer: 1–280 chars, not blank.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} chars`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
