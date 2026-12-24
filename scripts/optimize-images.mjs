// Turns the PNG exports in src/assets/img into WebP (full size plus a small one for phones) and records their sizes.
import sharp from "sharp";
import { readdir, unlink, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = fileURLToPath(new URL("../src/assets/img/", import.meta.url));
const SMALL = 720;

for (const file of (await readdir(dir)).filter((f) => f.endsWith(".png"))) {
  const source = join(dir, file);
  const name = file.replace(/\.png$/, "");
  await sharp(source).resize({ width: 1536, withoutEnlargement: true }).webp({ quality: 80 }).toFile(join(dir, `${name}.webp`));
  await sharp(source).resize({ width: SMALL, withoutEnlargement: true }).webp({ quality: 76 }).toFile(join(dir, `${name}-sm.webp`));
  await unlink(source);
  console.log("optimized", name);
}

const sizes = {};
for (const file of (await readdir(dir)).filter((f) => f.endsWith(".webp") && !f.endsWith("-sm.webp"))) {
  const { width, height } = await sharp(join(dir, file)).metadata();
  sizes[file.replace(/\.webp$/, "")] = { width, height };
}
await writeFile(fileURLToPath(new URL("../src/data/image-sizes.json", import.meta.url)), `${JSON.stringify(sizes, null, 2)}\n`);
