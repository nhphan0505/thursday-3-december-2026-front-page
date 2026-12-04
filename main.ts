// Thursday 3 December 2026 — the world's news on one broadsheet page.
//
// The page is drawn ahead of time (render/build.mjs lays out HTML + inline SVG and a
// headless browser prints it at 1024x1024); this program only ships the finished PNG.
// It reads one file that lives in this repository and writes the same bytes to
// /output/entry.png on every run: no network, no clock, no randomness.
//
// Local run (MAKEFUN_OUTPUT_DIR stands in for /output):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { readFileSync, writeFileSync, mkdirSync, chmodSync } from 'node:fs';
import { join } from 'node:path';

const SOURCE = new URL('./assets/entry.png', import.meta.url);
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const OUT_FILE = join(OUT_DIR, 'entry.png');

const MAX_BYTES = 1_048_576; // 1 MiB gate
const MAX_SIDE = 1024; // pixels

const png = readFileSync(SOURCE);

// Sanity-check the asset before shipping it: PNG signature, IHDR size, byte cap.
const SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng = png.length > 24 && SIGNATURE.every((v, i) => png[i] === v) && png.toString('latin1', 12, 16) === 'IHDR';
const width = isPng ? png.readUInt32BE(16) : 0;
const height = isPng ? png.readUInt32BE(20) : 0;

if (!isPng) console.error('main.ts: assets/entry.png is not a PNG');
if (png.length > MAX_BYTES) console.error(`main.ts: entry.png is ${png.length} bytes (max ${MAX_BYTES})`);
if (width > MAX_SIDE || height > MAX_SIDE) console.error(`main.ts: entry.png is ${width}x${height} (max ${MAX_SIDE}x${MAX_SIDE})`);

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, png);
try {
  chmodSync(OUT_FILE, 0o644); // the grader reads outputs as another user
} catch {
  // read-only or non-POSIX filesystems: the default mode is already world-readable
}
