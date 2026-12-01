// Release Notes From Real Life — one brutally honest changelog line.
// Writes exactly one line (124 characters, inside the 160 cap) to
// <output dir>/entry.txt. No network, no dependencies, Node stdlib only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line is built from its changelog parts so the version, the fix and
// the known issue stay separately readable. Joined, it is exactly 124
// characters — inside the competition's 1–160 gate.
const VERSION = "v1.3.0";
const FIX = "Fixed: umbrella now lives by the front door.";
const KNOWN_ISSUE =
  "Known issue: it has rained 11 times since; it was upstairs for all 11.";
const LINE = `${VERSION} — ${FIX} ${KNOWN_ISSUE}`;

// Gate check first: the sealed scorer refuses anything outside 1–160
// characters or whitespace-only, so fail loudly here instead of shipping
// an entry the judge never sees.
function checkedLine(text: string): string {
  const chars = [...text].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry is ${chars} characters, outside the 1–160 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is whitespace-only");
  }
  return text;
}

function writeEntry(outDir: string, text: string): void {
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, checkedLine(text), "utf8");
  // Read back: the file on disk must be byte-identical to the intended line.
  if (readFileSync(target, "utf8") !== text) {
    throw new Error("entry.txt on disk differs from the intended line");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntry(outDir, LINE);
