// One Line to Your Boss You'd Never Send — entry point.
// Running this file writes the one-line entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: one specific moment (the renamed deck, the 2 a.m. ping, the
// footer with my name on it) instead of a generic complaint about bosses.
const entry: string =
  "You renamed my deck final_v7_REAL, presented it as your 'weekend thinking,' then pinged me at 2 a.m. to ask why slide 9 still had my name in the footer.";

// Gate: entry.txt must be 1-200 characters; fail loudly instead of
// shipping an invalid line.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry is ${entry.length} chars, gate allows 1-200`);
}
// It is a one-line contest: refuse any line break or padding whitespace
// so the judged text is exactly the single line above.
if (entry !== entry.trim() || /[\r\n]/.test(entry)) {
  throw new Error("entry must be a single unpadded line");
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`(${entry.length} characters)`);
