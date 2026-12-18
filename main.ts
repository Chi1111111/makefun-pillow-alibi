// The Pillow's Alibi — one funny line, at most 160 characters, in the pillow's voice.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "In my defense, Your Honor, he drooled on me first — I merely held his head hostage until the snooze button confessed it was an accomplice.";

if (entry.length > 160) throw new Error(`entry too long: ${entry.length} > 160 characters`);
if (entry.includes("\n")) throw new Error("entry must be a single line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.txt");
writeFileSync(dest, entry + "\n");

const written = readFileSync(dest, "utf8").trim();
if (written !== entry) throw new Error("written entry.txt differs from entry");
console.log(entry);
console.log(`${entry.length} characters`);
