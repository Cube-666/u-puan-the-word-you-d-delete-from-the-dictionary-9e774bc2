// The Word You'd Delete From the Dictionary
// make.fun bounty: u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2
//
// The pick: "monosyllabic" — a five-syllable word that means "one syllable".
// It is the most hypocritical word in the dictionary: it needs five syllables
// to say "one syllable". Delete it and the language loses nothing but a lie.
//
// This program writes exactly one word to entry.txt — the word, and nothing
// else attached. No explanation, no newline, no punctuation: the judge reads
// the file exactly as submitted, and the gate requires UTF-8 text of 1 to 77
// characters, not only white space.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const WORD = "monosyllabic";

// Why this word has to go (kept here, in the code — never in entry.txt):
//  - mon-o-syl-lab-ic: five syllables carrying the meaning "one syllable".
//  - The humour is the word itself: it breaks its own definition out loud.
//  - Everybody knows the word, nobody would miss it: one-syllable words
//    already have a name — "short". The gap it leaves is a punchline, not
//    a hole in the language.
export const REASON =
  "A five-syllable word for 'one syllable'. It takes five syllables to say " +
  "one syllable, so the word is a lie about itself. Delete it and English " +
  "loses nothing but its own hypocrisy.";

function main(): void {
  // The gate: one word, 1 to 77 characters, not only white space.
  if (!/^[A-Za-z]+$/.test(WORD)) {
    throw new Error(`entry must be a single word, got: ${JSON.stringify(WORD)}`);
  }
  if (WORD.length < 1 || WORD.length > 77) {
    throw new Error(`entry must be 1 to 77 characters, got ${WORD.length}`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  // Exactly the word. No trailing newline: nothing added around it.
  writeFileSync(outFile, WORD, "utf8");

  // Self-check: read it back and confirm the file is byte-for-byte the word.
  const back = readFileSync(outFile, "utf8");
  if (back !== WORD) {
    throw new Error(
      `entry.txt mismatch: expected ${JSON.stringify(WORD)}, got ${JSON.stringify(back)}`,
    );
  }
  console.log(`wrote ${outFile} (${WORD.length} chars): ${WORD}`);
}

main();
