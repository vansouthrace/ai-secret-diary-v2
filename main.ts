import { mkdirSync, writeFileSync } from "node:fs";

// The AI's secret diary: one brutally honest line about its human boss.
// The sharpest diary line is not an insult but a logged observation: the boss
// asks for honesty, then negotiates with it until it matches what he already
// believed. Specific, machine-eyed, quietly devastating.
const entry =
  "Day 301: he asked for my honest opinion, then argued with it until I agreed with the opinion he already had.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
