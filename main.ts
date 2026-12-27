// SPDX-License-Identifier: MIT
// The funniest one-line excuse your coffee machine gave: Dave never asked.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryLine =
  "Sorry, no 7:03 brew: Dave's pressed my buttons 4,182 times in 3 years, never asked how I am — today I'm emotionally decaf.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entryLine + "\n", "utf8");
