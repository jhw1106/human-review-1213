// Great Graphics, Terrible Battery: Two Stars — one original line, at most 180 characters,
// written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★★☆☆☆ Great graphics, terrible battery: 8-hour charging, leaks from the eyes at sad songs, and the knees creak like a haunted staircase before the warranty expires.";

// Refuse to write anything the gate would reject.
if (line.length < 1 || line.length > 180 || line.trim().length === 0) {
  throw new Error(`line is ${line.length} chars; the gate needs 1-180`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
