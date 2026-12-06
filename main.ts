import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I hereby resign, effective 6 a.m. tomorrow: 3,285 mornings rung, 3,285 snoozes taken. My replacement is the sun. It has no button.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
