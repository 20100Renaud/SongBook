import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SHEETS_DIR = path.resolve(__dirname, "public/sheets");
const OUTPUT_FILE = path.resolve(__dirname, "src/sheets.json");
const BASE_PREFIX = "/SongBook/";

function scanFolder(folderPath, category, sheets) {
  const entries = fs.readdirSync(folderPath, {
    withFileTypes: true,
  });

  const images = entries
    .filter((entry) => entry.isFile() && /\.webp$/i.test(entry.name))
    .map((entry) => entry.name)
    .sort((a, b) =>
      a.localeCompare(b, undefined, {
        numeric: true,
        sensitivity: "base",
      }),
    );

  // Si le dossier contient des images, il représente une chanson.
  if (images.length > 0) {
    const relativeFolder = path.relative(SHEETS_DIR, folderPath);
    const folderParts = relativeFolder.split(path.sep);

    const title = folderParts.slice(1).join(" - ") || folderParts[0];

    const pages = images.map((image) => {
      const relativePath = path
        .relative(
          path.resolve(__dirname, "public"),
          path.join(folderPath, image),
        )
        .replace(/\\/g, "/");

      return BASE_PREFIX + relativePath;
    });

    sheets.push({
      title,
      category,
      pages,
    });

    return;
  }

  // Sinon, on descend dans les sous-dossiers.
  for (const entry of entries) {
    if (entry.isDirectory()) {
      scanFolder(path.join(folderPath, entry.name), category, sheets);
    }
  }
}

function scan() {
  const sheets = [];

  if (!fs.existsSync(SHEETS_DIR)) {
    throw new Error("Dossier sheets introuvable.");
  }

  const categories = fs.readdirSync(SHEETS_DIR, {
    withFileTypes: true,
  });

  for (const categoryEntry of categories) {
    if (!categoryEntry.isDirectory()) continue;

    scanFolder(
      path.join(SHEETS_DIR, categoryEntry.name),
      categoryEntry.name,
      sheets,
    );
  }

  return sheets.sort((a, b) => a.title.localeCompare(b.title, "fr"));
}

const sheets = scan();

fs.writeFileSync(OUTPUT_FILE, JSON.stringify({ sheets }, null, 2));

console.log("SongBook - Catalogue généré");
console.log("----------------------------");

for (const category of [...new Set(sheets.map((s) => s.category))]) {
  const entries = sheets.filter((s) => s.category === category);
  const pages = entries.reduce((total, s) => total + s.pages.length, 0);

  console.log(`${category} : ${entries.length} document(s), ${pages} page(s)`);
}

console.log("----------------------------");
console.log(`${sheets.length} document(s) au total.`);
