import { mkdirSync, writeFileSync } from "node:fs";

// Resignation-letter voice, one line: the count (3,285 mornings) makes the
// joke concrete, and the sun as replacement closes it — no button to snooze.
const line =
  "I hereby resign, effective 6 a.m. tomorrow: 3,285 mornings rung, 3,285 snoozes taken. My replacement is the sun. It has no button.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
