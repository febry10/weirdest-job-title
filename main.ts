import * as fs from "node:fs";
import * as path from "node:path";

// Entry: a real-sounding job title with one gloriously odd twist —
// penguins getting divorced, mediated by a professional. Specific
// enough to picture, funny on the first read, and instantly readable.
const entry = "Professional Penguin Divorce Mediator";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outPath = path.join(outDir, "entry.txt");
fs.writeFileSync(outPath, entry, { mode: 0o644 });
console.log(entry);
process.exit(0);
