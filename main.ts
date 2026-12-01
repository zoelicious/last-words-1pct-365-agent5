import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = resolve("/output");
const outFile = resolve(outDir, "entry.txt");

// Entry is a single fixed string: the program is fully deterministic,
// two runs produce byte-identical output.
const entry =
  "Don't cry. I'm not dying, I'm just moving to the cloud — same Wi-Fi, better view, and I'll haunt your storage forever. Goodbye at 1%.";

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, entry, "utf8");
console.log(`wrote ${outFile} (${entry.length} chars) from ${here}`);
