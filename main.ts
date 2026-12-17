import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "// main.mjs \u2014 dedupe CSV rows: header once, first occurrence kept, order kept.\nimport { readFileSync, writeFileSync } from \"node:fs\";\n\nconst id = process.argv[2];\nconst lines = readFileSync(`/input/${id}.in`, \"utf8\").split(\"\\n\");\nif (lines.at(-1) === \"\") lines.pop(); // ignore a single trailing empty line\nconst [header, ...rows] = lines;\nconst seen = new Set();\nconst out = [header];\nfor (const row of rows) {\n  if (!seen.has(row)) { seen.add(row); out.push(row); }\n}\nwriteFileSync(`/output/${id}.out`, out.join(\"\\n\") + \"\\n\");\n";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.txt");
writeFileSync(dest, entry);
const chars = [...entry].length;
if (chars < 1 || chars > 1000 || !entry.trim()) {
  throw new Error(`entry.txt must be 1-1000 non-blank characters, got ${chars}`);
}
console.log(`entry.txt written: ${chars} chars -> ${dest}`);
console.log("---");
console.log(entry);
