import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SHEETS_DIR = path.resolve(__dirname, "public/sheets");
const OUTPUT_FILE = path.resolve(__dirname, "src/sheets.json");
const BASE_PREFIX = "/SongBook/";

function scan() {
  const sheets = [];

  if (!fs.existsSync(SHEETS_DIR)) {
    console.error("Dossier sheets introuvable.");
    process.exit(1);
  }

  const categories = fs.readdirSync(SHEETS_DIR, {
    withFileTypes: true,
  });

  for (const categoryEntry of categories) {
    if (!categoryEntry.isDirectory()) continue;

    const category = categoryEntry.name;
    const categoryPath = path.join(SHEETS_DIR, category);

    const folders = fs.readdirSync(categoryPath, {
      withFileTypes: true,
    });

    for (const folder of folders) {
      if (!folder.isDirectory()) continue;

      const folderPath = path.join(categoryPath, folder.name);

      const images = fs
        .readdirSync(folderPath)
        .filter((file) => /\.webp$/i.test(file))
        .sort((a, b) =>
          a.localeCompare(b, undefined, {
            numeric: true,
            sensitivity: "base",
          }),
        );

      if (images.length === 0) continue;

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
        title: folder.name,
        category,
        pages,
      });
    }
  }

  return sheets.sort((a, b) => a.title.localeCompare(b.title, "fr"));
}

const sheets = scan();

fs.writeFileSync(OUTPUT_FILE, JSON.stringify({ sheets }, null, 2));

console.log(`${sheets.length} partition(s) trouvée(s).`);
console.log(
  `${sheets.reduce((total, sheet) => total + sheet.pages.length, 0)} page(s) WebP trouvée(s).`,
);
