// The One Percent Excuse — make.fun bounty u-pad1221-the-one-percent-excuse-81abf91a
// Deterministic, no network: writes exactly one crafted line to /output/entry.txt.
// Gate: UTF-8 text, 1-200 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Tell my tabs I loved them \u2014 all 47, even the one playing music I never found.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
