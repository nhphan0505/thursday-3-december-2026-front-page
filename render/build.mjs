// Builds the front page: stories + scenes + map -> HTML -> headless Chrome -> PNG.
//   node render/build.mjs            (writes render/out/page.html, raw.png, preview300.png and assets/entry.png)
// Build-time only; main.ts never runs this.

import { writeFileSync, mkdirSync, existsSync, statSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { renderPage } from './page.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const outDir = join(here, 'out');
mkdirSync(outDir, { recursive: true });

const htmlPath = join(outDir, 'page.html');
writeFileSync(htmlPath, renderPage(), 'utf8');

const chromeCandidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const chrome = chromeCandidates.find((p) => existsSync(p));
if (!chrome) throw new Error('no Chrome/Edge found; set CHROME_PATH');

const rawPath = join(outDir, 'raw.png');
const scale = process.env.RENDER_SCALE ?? '1';
const shot = spawnSync(
  chrome,
  [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-first-run',
    '--disable-extensions',
    '--font-render-hinting=none',
    `--force-device-scale-factor=${scale}`,
    '--window-size=1024,1024',
    '--virtual-time-budget=4000',
    `--user-data-dir=${join(outDir, 'chrome-profile')}`,
    `--screenshot=${rawPath}`,
    pathToFileURL(htmlPath).href,
  ],
  { encoding: 'utf8' },
);
if (shot.status !== 0 || !existsSync(rawPath)) {
  console.error(shot.stdout, shot.stderr);
  throw new Error('chrome screenshot failed');
}

// Normalise to an exact 1024x1024 RGB PNG under 1 MiB and write a 300px preview.
const py = `
import sys
from PIL import Image
raw, entry, prev = sys.argv[1], sys.argv[2], sys.argv[3]
im = Image.open(raw).convert("RGB")
if im.size != (1024, 1024):
    im = im.resize((1024, 1024), Image.Resampling.LANCZOS)
im.save(entry, format="PNG", optimize=True)
import os
if os.path.getsize(entry) > 1000000:
    q = im.quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    q.save(entry, format="PNG", optimize=True)
im.resize((300, 300), Image.Resampling.LANCZOS).save(prev, format="PNG")
print(Image.open(entry).size, os.path.getsize(entry))
`;
const entryPath = join(root, 'assets', 'entry.png');
mkdirSync(dirname(entryPath), { recursive: true });
const post = spawnSync('python', ['-c', py, rawPath, entryPath, join(outDir, 'preview300.png')], { encoding: 'utf8' });
if (post.status !== 0) {
  console.error(post.stderr);
  throw new Error('post-processing failed');
}
console.log('entry.png', post.stdout.trim(), `${statSync(entryPath).size} bytes`);
