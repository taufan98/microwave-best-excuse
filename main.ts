// The Microwave's Best Excuse — make.fun bounty
// u-bussines-alfie-the-microwave-s-best-excuse-d1275488
//
// Writes one line (max 280 characters): the funniest excuse a microwave
// gives when it stops heating food but keeps spinning.
//
// The line: deadpan, in the appliance's own voice, one specific detail
// (the plate asked first), single sentence, kitchen friendly.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I heated the plate, not the food — the plate asked first, and it never once complained about the wait.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
