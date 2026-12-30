import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const imageDir = path.resolve('src/assets/images');
const sizes = [640, 960, 1400];

for (const file of await fs.readdir(imageDir)) {
  if (!file.toLowerCase().endsWith('.webp')) continue;

  const input = path.join(imageDir, file);
  const metadata = await sharp(input).metadata();
  const baseName = file.replace(/\.webp$/i, '');

  for (const width of sizes) {
    if (!metadata.width || metadata.width <= width) continue;

    const output = path.join(imageDir, `${baseName}-${width}.webp`);
    await sharp(input)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 86, effort: 5 })
      .toFile(output);
  }
}
