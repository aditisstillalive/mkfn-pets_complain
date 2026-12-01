// Pets Complain: One Line, One Laugh — entry program.
// Writes one dog's complaint about its human to /output/entry.txt (gate: 1-140 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 140;
const LINE = "She sniffs every baby's head at the park, but I sniff ONE stranger's butt and suddenly it's time to go home.";

const text = LINE.trim();
const length = [...text].length;
if (length < 1 || length > LIMIT) {
  throw new Error(`entry is ${length} chars; the gate allows 1-${LIMIT}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${length} chars to ${join(outDir, "entry.txt")}`);
