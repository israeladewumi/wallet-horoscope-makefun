// Wallet Horoscopes for Next Week — make.fun entry.
// Writes the entry line to /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in locally).
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Mercury is in retrograde and so is your portfolio: this week you " +
  "will sell the exact bottom with total conviction.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
