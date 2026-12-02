import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SHEETS_DIR = path.resolve(__dirname, "public/sheets");
const OUTPUT_FILE = path.resolve(__dirname, "src/sheets.json");
const BASE_PREFIX = "/SongBook/";

function scan(dir, category = "") {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const sheets = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      sheets.push(...scan(fullPath, entry.name));
    } else if (entry.name.toLowerCase().endsWith(".pdf")) {
      const relativePath = path
        .relative(path.resolve(__dirname, "public"), fullPath)
        .replace(/\\/g, "/");
      sheets.push({
        path: BASE_PREFIX + "sheets/" + relativePath,
        category: category,
        title: entry.name.replace(".pdf", ""),
      });
    }
  }

  return sheets;
}

const sheets = scan(SHEETS_DIR);
fs.writeFileSync(OUTPUT_FILE, JSON.stringify({ sheets }, null, 2));
console.log(`${sheets.length} partition(s) trouvée(s).`);
