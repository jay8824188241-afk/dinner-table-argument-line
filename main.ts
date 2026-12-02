// The Dinner Table Argument Line — make.fun bounty entry.
// Writes one plain-text sentence (an unpopular food opinion) to
// /output/entry.txt. Node 22 standard library only; fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";

// Final line, sharpened from the verified v1 draft: cut the padding
// ("every", "famous", "really", "a lot of", "quietly adds", "everyone
// else") so the turn lands faster, put the listener at the table with
// "telling you", and use the habitual "sneaks" so it reads as something
// blurted mid-meal rather than a one-off accusation. 17 words.
const line =
  "Grandma's secret ingredient is just extra salt she sneaks in while telling you not to add any.";

// Gate self-checks: 1-180 characters, a single line, one sentence, and the
// judge brief's cap of 25 words.
const words = line.trim().split(/\s+/).length;
if (line.length < 1 || line.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${line.length}`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry must be a single line");
}
if (words > 25) {
  throw new Error(`entry must be at most 25 words, got ${words}`);
}
if (!line.endsWith(".") || line.slice(0, -1).includes(".")) {
  throw new Error("entry must be a single sentence ending with a period");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, line, "utf8");
