// crisp-printer — make.fun entry for "The Printer Excuse Open".
// Behaviour: write one fixed one-line excuse for why the printer never
// works exactly when you need it most, to /output/entry.txt.
// The text is fixed, so every run produces the exact same bytes.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "It printed page one perfectly, then retired on the spot \u2014 apparently the rest of my thesis is above its pay grade.";

// House gate (RULES.txt): UTF-8 text of 1 to 160 characters, not only
// whitespace, a single line. Validate the same gate here before writing.
const MIN_CHARS = 1;
const MAX_CHARS = 160;
if (TEXT.length < MIN_CHARS || TEXT.length > MAX_CHARS) {
  throw new Error(`entry is ${TEXT.length} chars, gate is ${MIN_CHARS}-${MAX_CHARS}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (TEXT.includes("\n") || TEXT.includes("\r")) {
  throw new Error("entry must be a single line");
}

// Never remove or chmod /output itself; only create it if missing and
// write the file inside it. No trailing newline: the file is exactly TEXT.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
