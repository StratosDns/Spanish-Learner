#!/usr/bin/env node
/* Draws the app icons (no dependencies): a yellow circle with a red "Ñ" on red.
   Writes icons/icon-192.png, icon-512.png, icon-maskable-512.png, apple-touch-icon.png, favicon-32.png.
   Run: node tools/make-icons.js */
'use strict';
const fs = require('fs'), path = require('path'), zlib = require('zlib');

const RED = [200, 16, 46], YELLOW = [241, 191, 0];

/* ---------- PNG encoder ---------- */
const CRC = new Uint32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc32 = (buf) => { let c = 0xffffffff; for (const b of buf) c = CRC[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]); const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
function png(size, rgba) {
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4); ihdr[8] = 8; ihdr[9] = 6; // 8-bit RGBA
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y++) { raw[y * (size * 4 + 1)] = 0; rgba.copy(raw, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4); }
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

/* ---------- geometry ---------- */
function segDist(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - ax - t * dx, py - ay - t * dy);
}
// The Ñ, in units of the yellow circle's radius, centred on (0,0)
function letter() {
  const s = 0.03, w = 0.36, top = -0.33 + s, bot = 0.6 + s;
  const strokes = [[-w, top, -w, bot], [-w, top, w, bot], [w, top, w, bot]];
  const tilde = []; const N = 24;
  for (let i = 0; i <= N; i++) { const t = i / N; tilde.push([-0.32 + 0.64 * t, -0.62 + s - 0.075 * Math.sin(2 * Math.PI * t)]); }
  return { strokes, sw: 0.17, tilde, tw: 0.11 };
}
const L = letter();
function inLetter(x, y) { // x,y in circle-radius units
  for (const [ax, ay, bx, by] of L.strokes) if (segDist(x, y, ax, ay, bx, by) < L.sw / 2) return true;
  for (let i = 0; i < L.tilde.length - 1; i++) if (segDist(x, y, ...L.tilde[i], ...L.tilde[i + 1]) < L.tw / 2) return true;
  return false;
}

/* ---------- render ---------- */
// bg: 'circle' (transparent corners, red disc) or 'square' (full red); R: yellow circle radius (fraction of size)
function render(size, bg, R) {
  const out = Buffer.alloc(size * size * 4), SS = 4;
  for (let py = 0; py < size; py++) for (let px = 0; px < size; px++) {
    let r = 0, g = 0, b = 0, a = 0;
    for (let sy = 0; sy < SS; sy++) for (let sx = 0; sx < SS; sx++) {
      const x = (px + (sx + 0.5) / SS) / size - 0.5, y = (py + (sy + 0.5) / SS) / size - 0.5;
      const d = Math.hypot(x, y);
      let c = null;
      if (bg === 'square' || d < 0.5) c = RED;
      if (d < R) c = inLetter(x / R, y / R) ? RED : YELLOW;
      if (c) { r += c[0]; g += c[1]; b += c[2]; a += 255; }
    }
    const n = SS * SS, i = (py * size + px) * 4, cov = a / 255;
    if (cov) { out[i] = Math.round(r / cov); out[i + 1] = Math.round(g / cov); out[i + 2] = Math.round(b / cov); }
    out[i + 3] = Math.round(a / n);
  }
  return png(size, out);
}

const dir = path.join(__dirname, '..', 'icons'); fs.mkdirSync(dir, { recursive: true });
const jobs = [
  ['icon-192.png', 192, 'circle', 0.38],
  ['icon-512.png', 512, 'circle', 0.38],
  ['icon-maskable-512.png', 512, 'square', 0.3], // content inside the 80% safe zone
  ['apple-touch-icon.png', 180, 'square', 0.36], // iOS fills transparency with black, so no transparent corners
  ['favicon-32.png', 32, 'circle', 0.4],
];
for (const [name, size, bg, R] of jobs) { fs.writeFileSync(path.join(dir, name), render(size, bg, R)); console.log('✓ icons/' + name); }
