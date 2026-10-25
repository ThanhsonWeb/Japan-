import { mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

// Verified free photo pages and license details are in public/images/CREDITS.md.
const photos = [
  ['fuji-hero', 'https://images.unsplash.com/photo-1767286694091-2bffe3e8b489?auto=format&fit=max&w=2400&q=85', 2400],
  ['fuji-lake', 'https://images.pexels.com/photos/31218427/pexels-photo-31218427.jpeg?auto=compress&w=2400', 2400],
  ['fuji-spring', 'https://images.unsplash.com/photo-1775970406840-d523776a3a2a?auto=format&fit=max&w=1600&q=85', 1600],
  ['kyoto-street', 'https://images.unsplash.com/photo-1624253321171-1be53e12f5f4?auto=format&fit=max&w=1000&q=85', 1000],
  ['tokyo-alley', 'https://images.unsplash.com/photo-1677003714423-cf7f1ce0a27d?auto=format&fit=max&w=1000&q=85', 1000],
  ['osaka-castle', 'https://images.unsplash.com/photo-1772123327499-b1447bc95ce3?auto=format&fit=max&w=1000&q=85', 1000],
  ['hokkaido-pond', 'https://images.unsplash.com/photo-1545105511-839f4a45a030?auto=format&fit=max&w=1000&q=85', 1000],
  ['shirakawa-village', 'https://images.unsplash.com/photo-1729669375200-9008ea007cdd?auto=format&fit=max&w=1400&q=85', 1400],
];

await mkdir('public/images', { recursive: true });
await Promise.all(photos.map(async ([name, url, width]) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${name}: HTTP ${response.status}`);
  const input = Buffer.from(await response.arrayBuffer());
  const output = await sharp(input).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 83 }).toBuffer();
  await writeFile(`public/images/${name}.webp`, output);
  console.log(`${name}.webp: ${Math.round(output.length / 1024)} KB`);
}));
