// Famous Last Words entrypoint — revision candidate.
//
// The joke here is about idempotency keys at checkout.
// An idempotency key lets a payment system recognize a retried
// request as the same purchase instead of charging twice. The
// safety property only works when each purchase carries its own
// key. Giving every checkout the same key keeps the promise in
// the most literal possible way: no one can ever be charged
// twice, because after the first purchase the system treats
// every later checkout as a duplicate of it. The store is
// perfectly protected from double charges and perfectly unable
// to sell anything to a second customer. That is the exact
// confidence of an agent announcing a safety fix in the second
// before production breaks.
// This program only writes the one-liner to disk. It does not
// touch any payment system, which is more restraint than the
// speaker in the joke managed to show.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const ENTRY_TEXT =
  "One idempotency key for every checkout now, so nobody gets charged twice. Only our first customer can buy anything. Live.";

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
