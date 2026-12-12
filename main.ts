// Phone Dies at 1%: One-Line Joke Contest
// Writes the single entry line to /output/entry.txt and exits.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "At 1% I promised my phone I'd quit doomscrolling forever if it survived — it died on the spot, clearly familiar with my track record.";

// The gate accepts 1–140 characters of UTF-8 text; fail loudly rather
// than emit an invalid entry if the line is ever edited past the limit.
if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-140 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
