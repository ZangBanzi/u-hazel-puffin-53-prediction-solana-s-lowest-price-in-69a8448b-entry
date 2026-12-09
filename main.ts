// Prediction: Solana's lowest price in the next 24 hours — one exact low, one concrete reason.
//
// The program writes one text to /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in for
// /output outside the grader's container). Node 22.18+, standard library only.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "SOL's next-24h low: $57.85. Sellers took charge after the $62.80 rejection, and the $58.76 two-day floor breaks on its first retest — that sweep prints the low.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE);
console.log(LINE);
