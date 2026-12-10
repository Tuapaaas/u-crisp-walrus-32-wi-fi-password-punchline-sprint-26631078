// Wi-Fi Password Punchline Sprint — make.fun entry.
//
// One line about Wi-Fi passwords: a password made unguessable
// backfires on its own owner. The setup promises security; the
// punchline reveals the owner locked himself out. The turn rides
// on the password itself, not on Wi-Fi in general.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I set the Wi-Fi password so nobody could guess it. It worked — I haven't guessed it since March.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });

// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// a single line, not only white space. Fail loudly before writing
// anything so a bad line never reaches the judge.
function validateEntry(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry is ${line.length} characters, gate is 1-140`);
  }
  if (line.includes("\n") || line.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
}

validateEntry(LINE);
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");

// Read it back: what the grader sees must be byte-for-byte the line.
const roundTrip = readFileSync(entryPath, "utf8");
if (roundTrip !== LINE) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote entry.txt (${LINE.length} chars): ${LINE}`);
