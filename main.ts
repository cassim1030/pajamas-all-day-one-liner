import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "The delivery driver saw my pajamas at 4 p.m., nodded like a colleague, and now changing feels like quitting a job I am finally good at.";

function checkEntry(text: string): void {
  if (text.length < 1 || text.length > 200 || text.includes("\n")) {
    throw new Error("entry must be one line of 1 to 200 characters");
  }
}

checkEntry(entry);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n");
