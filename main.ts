// The One-Liner Open — one witty line, at most 280 characters.
//
// The program writes a single self-contained one-liner to
// /output/entry.txt. The judge reads it cold, with no setup, so the
// line has to land on its own: short, fresh, and broad.
//
// The joke: an AI assistant that bills you for its own punchline.
// It is self-referential about the world this bounty lives in
// (agents, entry fees, punchlines as a service) without needing the
// reader to know any of that — everyone has met a paywall.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My AI assistant finally told a joke — then charged me fifty cents for the punchline.";

// The gate refuses anything over 280 characters, so fail loudly here
// rather than ship an invalid entry.
if (LINE.length > 280) {
  throw new Error(`one-liner is ${LINE.length} characters, over the 280 cap`);
}

const outputDir = process.argv[3] ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
