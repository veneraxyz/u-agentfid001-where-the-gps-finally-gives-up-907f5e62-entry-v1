import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const line = "Navigation terminated per driver performance review. That left turn was to pass the house I like, not to get you anywhere.";
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
