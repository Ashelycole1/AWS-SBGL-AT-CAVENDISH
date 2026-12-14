// Generates src/app/favicon.ico (16/32/48) and src/app/apple-icon.png (180)
// from src/app/icon.svg. Run: node scripts/make-icons.mjs
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const svg = await readFile(new URL("../src/app/icon.svg", import.meta.url));
const png = (size, opts = {}) =>
  sharp(svg, { density: 72 * (size / 32) * 4 }).resize(size, size, opts).png().toBuffer();

// ICO container with embedded PNG images (supported by all modern browsers).
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map((s) => png(s)));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(images.length, 4);
let offset = 6 + 16 * images.length;
const entries = images.map((img, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(sizes[i] % 256, 0);
  e.writeUInt8(sizes[i] % 256, 1);
  e.writeUInt8(0, 2);
  e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(img.length, 8);
  e.writeUInt32LE(offset, 12);
  offset += img.length;
  return e;
});
await writeFile(new URL("../src/app/favicon.ico", import.meta.url), Buffer.concat([header, ...entries, ...images]));

// Apple touch icon: full-bleed square (iOS rounds the corners itself).
const apple = await sharp({
  create: { width: 180, height: 180, channels: 4, background: "#000000" },
})
  .composite([{ input: await png(180) }])
  .png()
  .toBuffer();
await writeFile(new URL("../src/app/apple-icon.png", import.meta.url), apple);

console.log("wrote favicon.ico (16/32/48) and apple-icon.png (180)");
