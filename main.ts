// u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7:
// "One Emoji for the Market Today".
//
// The entry is exactly one emoji and nothing else — no words, no other
// characters, not even a trailing newline. The pick is the melting face:
// on 2026-12-05 Bitcoin fell about 17% in a day (roughly $51,000 to
// $42,000) on a quantum/encryption scare plus a tech rout and forced
// selling, the Fear & Greed Index at 8 (extreme fear), and gold the
// only thing holding up. Portfolios are melting. The glyph says it at
// a glance, and it could only be the pick for a meltdown day like this
// one, not for any ordinary down day.
//
// The program writes that single emoji to the grader's output
// directory. The kit's competition.yaml names the output file
// /output/entry.txt, so the program writes entry.txt and also prints
// the emoji to stdout. No network, no randomness, Node 22 stdlib only.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "\u{1FAE0}";

// Guard: the gate requires exactly one emoji and nothing else, so fail
// loudly here rather than shipping an invalid entry.
if ([...TEXT].length !== 1) {
  throw new Error(`entry is ${[...TEXT].length} chars, must be exactly 1 emoji`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT);
console.log("wrote entry.txt");
console.log(TEXT);
