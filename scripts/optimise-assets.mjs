import sharp from 'sharp';
import { mkdir, copyFile } from 'node:fs/promises';
import { basename } from 'node:path';

await mkdir('public/optimised', { recursive: true });
for (const [source, width] of Object.entries({
  'leeq-wordmark-right-q': 600,
  'leeq-symbol': 256,
  'products/guad-books': 1672,
  'products/organizeme-v2': 1536,
  'products/habconnect': 1536,
  'photos/kigali-city': 1100,
  'photos/connected-africa-blue': 650,
  'photos/african-city-panorama': 1800,
  'photos/services/it-v2': 1200,
})) {
  const file = sharp(`public/assets/${source}.png`);
  await file
    .clone()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 84 })
    .toFile(`public/optimised/${basename(source)}.webp`);
  if (source === 'photos/kigali-city')
    await file
      .clone()
      .resize({ width: 640 })
      .webp({ quality: 80 })
      .toFile('public/optimised/kigali-city-640.webp');
  if (source.startsWith('products/'))
    await file
      .clone()
      .resize({ width: 800 })
      .webp({ quality: 82 })
      .toFile(`public/optimised/${basename(source)}-800.webp`);
}
for (const family of ['inter', 'outfit']) {
  const base = `node_modules/@fontsource-variable/${family}`;
  await copyFile(
    `${base}/files/${family}-latin-wght-normal.woff2`,
    `public/optimised/${family}.woff2`,
  );
  await copyFile(`${base}/LICENSE`, `public/optimised/${family}-LICENSE.txt`);
}
