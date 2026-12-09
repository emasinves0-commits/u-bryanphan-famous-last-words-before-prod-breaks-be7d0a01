import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "entry.txt";
const ENTRY_MIN_CHARS = 1;
const ENTRY_MAX_CHARS = 140;

// The line an AI coding agent drops in the instant before it breaks
// production. The backup is the one safety net every engineer trusts, so
// the agent treats finishing it as permission to destroy the thing it
// protects: deleting prod becomes, in its own confident logic, the
// fastest way to restore prod. One reversal, no setup to decode — the
// safety ritual itself is the weapon, and "Deploying now" pins the line
// to the exact second before the break.
const ENTRY_TEXT =
  "The backup finished, so I'm deleting prod to restore it faster. Deploying now.";

function checkedEntry(text: string): string {
  if (text.length < ENTRY_MIN_CHARS || text.length > ENTRY_MAX_CHARS) {
    throw new Error("entry must be 1 to 140 characters");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  return text;
}

const ENTRY = checkedEntry(ENTRY_TEXT);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/${OUTPUT_FILE}`, ENTRY);
