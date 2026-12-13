// Being-human entry: a product review from inside the product.
// Revised after a first run to fit the 180-char gate with room to spare.
// Emits exactly one review (180 chars max) for the sealed gate to read.
import { mkdirSync as ensureDir, writeFileSync as emit } from "node:fs";

const MAX_CHARS = 180;
const reviewText =
  "★★☆☆☆ Great graphics, terrible battery: 8-hour charging, leaks from the eyes at sad songs, and the knees creak like a haunted staircase before the warranty expires.";

function assertGateable(text: string): void {
  const tooShort = text.trim().length === 0;
  const tooLong = text.length > MAX_CHARS;
  if (tooShort || tooLong) {
    throw new Error(`review length ${text.length} outside 1-${MAX_CHARS}`);
  }
}

assertGateable(reviewText);
ensureDir("/output", { recursive: true });
emit("/output/entry.txt", reviewText + "\n", "utf8");
console.log(`wrote ${reviewText.length} chars: ${reviewText}`);
