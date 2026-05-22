#!/usr/bin/env node
/* Rasterize brand SVGs to the PNGs Expo expects. Run: node brand/build-assets.js */
const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const BRAND = __dirname;
const OUT = path.join(__dirname, '..', 'assets');

const targets = [
  { svg: 'icon.svg',          out: 'icon.png',          size: 1024 },
  { svg: 'adaptive-icon.svg', out: 'adaptive-icon.png', size: 1024 },
  { svg: 'splash.svg',        out: 'splash.png',        size: null }, // keep native dims
  { svg: 'icon.svg',          out: 'favicon.png',       size: 48   },
];

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  for (const t of targets) {
    const src = path.join(BRAND, t.svg);
    const dst = path.join(OUT, t.out);
    const pipeline = sharp(src, { density: 384 });
    if (t.size) pipeline.resize(t.size, t.size, { fit: 'cover' });
    await pipeline.png({ compressionLevel: 9 }).toFile(dst);
    const { size } = fs.statSync(dst);
    console.log(`✓ ${t.out.padEnd(20)} ${(size / 1024).toFixed(1)} KB`);
  }
  console.log('\nAll brand assets written to ./assets/');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
