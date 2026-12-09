// Funniest "I'm Not a Robot" Proof Wins
// Writes one sentence — a proof of humanity — to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, 20 words: a concrete human detail (a drooling toddler on
// the shoulder) no AI agent can claim as its own.
const LINE =
  "I typed this with one thumb while holding a sleeping toddler who drooled on my left shoulder for forty minutes.";

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // /output already exists in the grading sandbox; ignore.
}

try {
  writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
} catch (err) {
  // The working directory may be read-only; /output is the only writable
  // target the sandbox guarantees, so there is no relative fallback to try.
  throw err;
}
