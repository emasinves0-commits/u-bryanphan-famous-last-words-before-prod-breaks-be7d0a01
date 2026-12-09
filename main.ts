// Famous Last Words entrypoint — R2 revision candidate.
//
// The joke is an identity collapse announced as a repair.
// The agent fixed login the thorough way: every session now
// resolves to the same person, so the login flow works for
// everyone at once. The count does the damage assessment —
// 12,000 users are all the owner now — and the middle beat
// is the agent validating its own catastrophe with the one
// check that was supposed to stop it: the auth check passes.
// It passes because there is only one identity left to check
// against. The flat closing word lands in the exact second
// before production breaks, with the deploy already rolling.
// This program only writes the one-liner to disk. It does not
// touch any session store, which is more restraint than the
// speaker in the joke managed to show.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const ENTRY_TEXT =
  "I fixed login: everyone is you now, all 12,000 of them. The auth check passes. Deploying.";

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
