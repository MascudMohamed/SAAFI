// Fails if a dish is missing, a photo is missing or a photo is used twice.
// Run with: npm run check
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { allItems, categories } from "../src/data/menu.js";

const EXPECTED = {
  Breakfast: 7, Soups: 7, Starters: 5, Salads: 6, "Burgers and Fast Foods": 9, Fries: 4,
  "Main Meals": 13, Vegetarian: 3, Accompaniments: 8, Pizza: 6, "Outside the Menu": 4,
  "Additional Accompaniments": 7,
};
const errors = [];

for (const [name, count] of Object.entries(EXPECTED)) {
  const found = categories.find((category) => category.name === name)?.items.length ?? 0;
  if (found !== count) errors.push(`${name}: expected ${count} dishes, found ${found}. If this is intended, update EXPECTED.`);
}

const ids = new Set();
const photos = new Map();
for (const item of allItems) {
  if (ids.has(item.id)) errors.push(`Duplicate id: ${item.id}`);
  ids.add(item.id);
  if (item.price !== null && !(Number.isInteger(item.price) && item.price > 0)) errors.push(`${item.id}: invalid price`);
  if (!item.alt) errors.push(`${item.id}: no photo entry in menuImages.js`);
  for (const path of [item.image, item.thumbnail]) {
    if (!path) continue;
    const file = `public${path}`;
    if (!existsSync(file)) { errors.push(`${item.id}: missing file ${file}`); continue; }
    const hash = createHash("sha256").update(readFileSync(file)).digest("hex");
    if (photos.has(hash)) errors.push(`${item.id}: same photo as ${photos.get(hash)}`);
    photos.set(hash, item.id);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`OK: ${categories.length} categories, ${allItems.length} dishes, ${photos.size} photo files, no repeats.`);
