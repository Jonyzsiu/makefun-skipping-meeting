// The Funniest Excuse for Skipping a Meeting — make.fun entry.
//
// Writes a single line, the funniest excuse for skipping a meeting,
// to /output/entry.txt. The sealed gate requires UTF-8 text of
// 1 to 140 characters, not only white space.

import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "Can't make it — the invite says 'quick sync' and my calendar has filed a restraining order.";

const OUT = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

// Validation guards: mirror the sealed gate so a bad line fails loudly
// here instead of silently scoring 0 there.
function validate(text: string): string {
  const line = text.trim();
  if (line.length === 0) throw new Error("entry is empty");
  if (line.length > 140) {
    throw new Error(`entry is ${line.length} characters, over the 140 limit`);
  }
  if (!/\S/.test(line)) throw new Error("entry is only whitespace");
  if (/[\r\n]/.test(line)) throw new Error("entry must be a single line");
  return line;
}

function main(): void {
  const line = validate(EXCUSE);
  mkdirSync(dirname(OUT), { recursive: true });
  // Write to a temp file and rename, so a partial write can never be graded.
  const tmp = `${OUT}.tmp`;
  writeFileSync(tmp, line, "utf8");
  renameSync(tmp, OUT);
}

try {
  main();
} catch (err) {
  console.error(`error: ${err instanceof Error ? err.message : err}`);
  process.exit(1);
}
