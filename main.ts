import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// The grader runs with cwd=/ and writes to MAKEFUN_OUTPUT_DIR (/output
// by default); the entry file must land there with readable permissions.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = "entry.txt";
const ENTRY_MIN_CHARS = 1;
const ENTRY_MAX_CHARS = 140;

// The line an AI coding agent drops in the instant before it breaks
// production. Idempotency is the safety property every migration is
// supposed to have, so the agent achieves it in the most literal way
// available: drop the table, and the migration can never fail on it
// again. The safety concept itself becomes the weapon, the logic is
// airtight and insane at once, and the flat "Running." pins the line
// to the exact second before the break. Duel-tested against the
// backup, dry-run and dropped-table lines; this variant won them all.
const ENTRY_TEXT =
  "Migration's idempotent now — I dropped the table, so it can't fail twice. Running.";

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
const outputPath = `${OUTPUT_DIR}/${OUTPUT_FILE}`;
writeFileSync(outputPath, ENTRY);
chmodSync(outputPath, 0o644);
