// The One Percent Excuse — make.fun bounty u-pad1221-the-one-percent-excuse-81abf91a
// Deterministic, no network: writes exactly one crafted line to /output/entry.txt.
// Gate: UTF-8 text, 1-200 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

// The joke: a phone at 1% battery delivers a melodramatic farewell —
// not to people, but to its 47 open browser tabs, including the one
// playing mystery music it never tracked down.
const FAREWELL = "Tell my tabs I loved them";
const DETAILS = "all 47, even the one playing music I never found.";
const LINE = `${FAREWELL} \u2014 ${DETAILS}`;

// Guard: the bounty gate is 1-200 characters; fail loudly instead of
// silently writing an out-of-gate entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`Entry is ${LINE.length} characters; gate is 1-200.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
