import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 800 characters,
// not only white space. Honour $OUTPUT_DIR when the grader sets it.
const outDir = process.env.OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");

const ENTRY = [
  "Velvet Espresso Simmer Pot (room scent only)",
  "You need: 750 ml water; 2 tbsp whole coffee beans, lightly cracked (not grounds); 1 vanilla pod, split and scraped, pod and seeds; 2 tsp dark brown sugar; 5-cm strip orange peel, pith removed; 2 green cardamom pods, cracked; 1/8 tsp salt.",
  "1. Dry-toast beans and sugar in a 1-litre saucepan over medium heat 60 seconds, stirring, until sugar coats beans.",
  "2. Add water, vanilla, peel, cardamom, salt; bring to a bare simmer.",
  "3. Simmer uncovered 20 minutes, topping up with hot water if it drops by a third. Never leave unattended.",
  "Scent: warm espresso softened by creamy vanilla, neither bitter nor sweet, with caramelised sugar and a whisper of orange and cardamom — a hotel lounge beside a patisserie. Do not drink or put on skin; discard when cool.",
].join("\n");

if (ENTRY.length < 1 || ENTRY.length > 800 || !ENTRY.trim()) {
  throw new Error(`entry length ${ENTRY.length} outside 1-800`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

const written = readFileSync(outPath);
if (!written.equals(Buffer.from(ENTRY, "utf8"))) {
  throw new Error("read-back mismatch");
}
console.log(`Wrote ${outPath}: ${ENTRY.length} chars, ${written.length} bytes`);
