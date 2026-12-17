// Emits the judged Node CSV-dedupe program as entry.txt, length-checked.
// Clarity pass: the emitted program is a single template literal below;
// its character count is checked against the 1000-char gate before exit.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "// main.mjs - CSV dedupe: header once, first rows kept, order kept.\nimport { readFileSync, writeFileSync, readdirSync, mkdirSync } from \"node:fs\";\n// <id> from argv, else the lone /input/*.in file.\nconst id = process.argv[2] ??\n  readdirSync(\"/input\").find((f) => f.endsWith(\".in\"))?.slice(0, -3);\nmkdirSync(\"/output\", { recursive: true });\nconst text = readFileSync(`/input/${id}.in`, \"utf8\");\nif (!text) { writeFileSync(`/output/${id}.out`, \"\"); process.exit(0); }\nconst lines = text.split(\"\\n\");\nif (lines.at(-1) === \"\") lines.pop(); // one trailing empty line ignored\nconst noCR = (s) => (s.charCodeAt(s.length - 1) === 13 ? s.slice(0, -1) : s);\nconst seen = new Set(), out = [noCR(lines[0])]; // header once, unchanged\nfor (let i = 1; i < lines.length; i++) {\n  const row = noCR(lines[i]), n = seen.size; // whole line, CRLF ok\n  seen.add(row);\n  if (seen.size > n) out.push(row); // first occurrence: one set lookup/row\n}\nwriteFileSync(`/output/${id}.out`, out.join(\"\\n\") + \"\\n\");\n";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.txt");
writeFileSync(dest, entry);
const chars = [...entry].length;
if (chars < 1 || chars > 1000 || !entry.trim()) {
  throw new Error(`entry.txt must be 1-1000 non-blank characters, got ${chars}`);
}
// Code points, not UTF-16 units: [...entry] counts what the gate counts.
console.log(`entry.txt written: ${chars} chars -> ${dest}`);
console.log("---");
console.log(entry);
