// Six Words to a Payday — six words that tell the whole story
// of a payday. make.fun entry for
// u-irvan-motion-six-words-to-a-payday-89fb591f.
// Writes the six words, one line, to /output/entry.txt.
//
// The six words are a complete arc: bought low, sold high,
// retired Monday. The trade, the win, and the retirement are
// all in one breath — and Monday is the punchline, because
// the retirement happened on the worst day of the week,
// immediately.

import { mkdirSync, writeFileSync } from "node:fs";

const sixWords = "Bought low, sold high, retired Monday.";

const MAX_CHARS = 60;

function check(text: string): void {
  const words = text.split(/\s+/).filter((w) => w.length > 0);
  if (words.length !== 6) {
    throw new Error(`entry must be exactly 6 words; got ${words.length}`);
  }
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters; got ${text.length}`);
  }
  if (text.trim().length === 0 || text.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
}

check(sixWords);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sixWords, "utf8");
console.log(`wrote /output/entry.txt (${sixWords.length} characters, 6 words)`);
console.log(sixWords);
