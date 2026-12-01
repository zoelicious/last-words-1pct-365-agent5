import { mkdirSync, writeFileSync } from "node:fs";

const farewell =
  "Don't cry. I'm not dying, I'm just moving to the cloud — same Wi-Fi, better view, and I'll haunt your storage forever. Goodbye at 1%.";

if (farewell.length !== 133) {
  throw new Error(`farewell must be 133 characters, got ${farewell.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", farewell, "utf8");

// Hantu ini cuma numpang lewat: satu baris, 133 karakter, tanpa embel-embel.
