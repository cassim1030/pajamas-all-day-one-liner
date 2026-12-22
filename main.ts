import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "The delivery driver saw my pajamas at 4 p.m., nodded like a colleague, and now changing feels like quitting a job I am finally good at.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n");
