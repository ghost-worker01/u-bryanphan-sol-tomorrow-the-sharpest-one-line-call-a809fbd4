// u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4
// make.fun entry (program/v1, Node 22).
// The program writes exactly one text — one exact SOL/USD price call for tomorrow plus its single catalyst — to
// /output/entry.txt (gate: UTF-8 text, 1 to 160 characters, not only white space).
// Deterministic: no network, no clock, no randomness, no dependencies.
// The text is a fixed string, so every run writes identical bytes.
// Thesis is a fade of the bounce: $63.27 is today's high where sellers rejected the rally, and $58.88 is today's low that the thin book lets sellers retest — so the call is down, not up.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "From $61.10, SOL closes at $58.60 tomorrow (Dec 11): the $63.27 rejection caps the bounce and thin books let sellers retest the $58.88 low.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
