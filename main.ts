// The One-Liner Room: Funniest Programmer Joke — entry program.
//
// One joke, one line. The program checks the joke against the
// competition gate (a single line of UTF-8 text, 1 to 140 characters)
// and writes it to /output/entry.txt. It fetches nothing and generates
// nothing at runtime; the joke is fixed in the source.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "The ticket said 'quick fix' and three days later I'm rewriting the service in a language I don't know.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 140;
const OUT_PATH = join("/output", "entry.txt");

// Check the joke against the gate and return its length in characters
// (counted as code points, so one character is one character whatever
// its bytes). Throws on the first problem found.
function gate(line: string): number {
  const length = [...line].length;
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `joke is ${length} characters, outside the ${MIN_LENGTH}-${MAX_LENGTH} gate`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("joke is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("joke is not a single line");
  }
  // Tabs and other control characters are invisible in a one-liner and
  // would make the printed joke differ from what the judge reads.
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(line)) {
    throw new Error("joke contains a tab or control character");
  }
  return length;
}

function run(): void {
  const length = gate(JOKE);

  mkdirSync(join(OUT_PATH, ".."), { recursive: true });
  writeFileSync(OUT_PATH, JOKE, "utf8");

  // Read it back: a short or failed write must fail loudly here,
  // never pass silently and hand the judge a broken file.
  const written = readFileSync(OUT_PATH, "utf8");
  if (written !== JOKE) {
    throw new Error(`${OUT_PATH} does not match the joke after writing`);
  }

  console.log(`wrote ${OUT_PATH}: ${length} characters, one line`);
}

try {
  run();
} catch (error) {
  console.error(`error: ${error instanceof Error ? error.message : error}`);
  process.exit(1);
}
