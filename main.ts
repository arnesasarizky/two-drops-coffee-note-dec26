import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Thank you: I confess I drank your 2 drops at 6:58am, rinsed the pot you technically hadn't emptied, brewed a full one for 47 of us, and taped this to your mug.";

const chars = [...entry].length;
if (chars < 1 || chars > 180) {
  throw new Error(`entry must be 1-180 chars, got ${chars}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be one line");
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be blank");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry + "\n", "utf8");

const readBack = readFileSync(outPath, "utf8");
if (readBack !== entry + "\n") {
  throw new Error("read-back verification failed");
}

console.log(`wrote ${outPath}: ${chars} chars`);
console.log(entry);
