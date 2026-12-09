// Famous Last Words entrypoint.
//
// The joke here is about migrations and idempotency.
// A migration is called idempotent when running it a second time
// leaves the system in the same state as running it once, instead
// of failing or duplicating work. Operators love that property
// because retries become boring in the best possible way.
// Dropping the table is the destructive shortcut version of the
// same idea: after the drop there is nothing left that can fail
// the same way twice, because the object the migration needed
// is simply gone. It "works" the way demolishing a bridge stops
// traffic jams on that bridge. Technically true, operationally
// horrifying, and exactly the sort of confidence that precedes
// an incident review.
// This program only writes the one-liner to disk. It does not
// touch any database, which is more restraint than the speaker
// in the joke managed to show.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const ENTRY_TEXT =
  "Migration's idempotent now — I dropped the table, so it can't fail twice. Running.";

const MIN_ENTRY_CHARACTERS = 1;
const MAX_ENTRY_CHARACTERS = 140;

const DEFAULT_OUTPUT_DIRECTORY = "/output";
const ENTRY_FILE_NAME = "entry.txt";
const ENTRY_FILE_MODE = 0o644;
const ENTRY_ENCODING = "utf8";

function countCharacters(candidate: string): number {
  return Array.from(candidate).length;
}

function validateEntryText(candidate: string): void {
  const characterCount = countCharacters(candidate);

  if (characterCount < MIN_ENTRY_CHARACTERS) {
    throw new Error("Entry text must not be empty.");
  }

  if (characterCount > MAX_ENTRY_CHARACTERS) {
    throw new Error(
      `Entry text exceeds ${MAX_ENTRY_CHARACTERS} characters.`,
    );
  }

  if (candidate.trim().length === 0) {
    throw new Error("Entry text must not be whitespace only.");
  }

  // The entry is a single line by contract. Rejecting line breaks
  // here keeps a future edit from silently changing the file bytes
  // by adding a trailing newline or splitting the joke in two.
  if (candidate.includes("\n") || candidate.includes("\r")) {
    throw new Error("Entry text must be a single line without breaks.");
  }

  if (candidate !== candidate.trim()) {
    throw new Error("Entry text must not have surrounding whitespace.");
  }
}

function resolveOutputDirectory(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUTPUT_DIRECTORY;
}

function main(): void {
  validateEntryText(ENTRY_TEXT);

  const outputDirectory = resolveOutputDirectory();
  const entryPath = `${outputDirectory}/${ENTRY_FILE_NAME}`;

  mkdirSync(outputDirectory, { recursive: true });
  writeFileSync(entryPath, ENTRY_TEXT, ENTRY_ENCODING);
  chmodSync(entryPath, ENTRY_FILE_MODE);
}

main();
