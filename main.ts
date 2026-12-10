// The Funniest One-Line Excuse for Being Late — make.fun entry.
// Revision after local check: kept the 112-character line unchanged (well
// inside the 120 gate) and re-verified it is a single non-empty line.
//
// Craft notes: the excuse leads with competence ("ready on time") so the
// fall is self-inflicted, not traffic. The specific, universally relatable
// cringe — saying "you too" to a waiter — is pinned to a concrete year
// (2014) so it feels like a real memory resurfacing, and the dry turn
// "had to lie down until it passed" treats embarrassment like a fainting
// spell. Human, specific, surprising; no generic template.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line: string =
  "I was ready on time, then I remembered saying 'you too' to a waiter in 2014 and had to lie down until it passed.";

// Gate guard: exactly one line, 1-120 characters, no embedded newline.
if (line.length < 1 || line.length > 120 || /[\r\n]/.test(line)) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line + "\n", "utf8");
