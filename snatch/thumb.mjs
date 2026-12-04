// Render frames with headless Chromium: node render.mjs [--still t1,t2,...] [--from a --to b --out file.mp4]
// Serves this folder over a tiny static server, calls window.renderAt(t) per frame and pipes JPEGs into ffmpeg.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process';
import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url'; import { execSync } from 'node:child_process';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require(path.join(execSync('npm root -g').toString().trim(), 'playwright'))); }
const HERE = path.dirname(fileURLToPath(import.meta.url));
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const FPS = 24;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.ttf': 'font/ttf', '.json': 'application/json' };
const srv = http.createServer((req, res) => {
  const f = path.join(HERE, decodeURIComponent(req.url.split('?')[0]));
  if (!f.startsWith(HERE) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
}).listen(0);
const port = srv.address().port;
const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: (process.env.GLARGS || '--disable-gpu-vsync --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist').split(' ') });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
page.on('pageerror', e => console.error('PAGE ERROR', e.message));
await page.goto(`http://localhost:${port}/index.html`);
await page.waitForFunction(() => window.renderAt && window.fontsReady && window.thumbDraw, null, { timeout: 300000 });
await page.evaluate(() => window.fontsReady);
const b64 = await page.evaluate(() => { window.renderAt(0); window.thumbDraw(); return document.getElementById('c').toDataURL('image/png').slice(22); });
fs.writeFileSync(path.join(HERE, 'thumbnail.png'), Buffer.from(b64, 'base64')); console.log('thumb done'); await browser.close(); srv.close(); process.exit(0);
