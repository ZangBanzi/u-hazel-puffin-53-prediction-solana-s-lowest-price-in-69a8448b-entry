// Prediction: Solana's lowest price in the next 24 hours — one exact low, one concrete reason.
//
// The program writes one text to /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in for
// /output outside the grader's container). Node 22.18+, standard library only.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One number, one mechanism: the call is not "down" but a specific
// print — the first retest of the two-day floor sweeps the stops
// parked under it, and that sweep is where the 24-hour low is made.
const LINE = "SOL's next-24h low: $57.85. Sellers took charge after the $62.80 rejection, and the $58.76 two-day floor breaks on its first retest — that sweep prints the low.";

// The gate accepts at most 180 characters; fail loudly here rather
// than writing an entry the checker would reject.
if ([...LINE].length > 180) {
  throw new Error(`prediction is ${[...LINE].length} characters, over the 180 limit`);
}

// Write the prediction exactly as stated — the grader compares the
// file's text, so no trailing decoration is added here.
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE);
// Echo the prediction so a human running the program by hand sees
// exactly the text that was entered, character for character.
console.log(LINE);
