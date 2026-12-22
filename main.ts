// Funniest one-line excuse for wearing pajamas all day.
// Writes the selected entry to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "The delivery driver saw my pajamas at 4 p.m., nodded like a colleague, and now changing feels like quitting a job I am finally good at.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`${entry} (${entry.length} chars)`);
