// node shot.mjs [page.html] [out.png]: serve this folder, open the page, wait for window.ready, screenshot the canvas
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url'; import { execSync } from 'node:child_process';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require(path.join(execSync('npm root -g').toString().trim(), 'playwright'))); }
const HERE = path.dirname(fileURLToPath(import.meta.url)), page_ = process.argv[2] || 'sheet.html', out = process.argv[3] || 'cast_sheet.png';
const MIME = { '.html': 'text/html', '.js': 'text/javascript' };
const srv = http.createServer((req, res) => { const f = path.join(HERE, decodeURIComponent(req.url.split('?')[0])); if (!f.startsWith(HERE) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res); }).listen(0);
const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: 3000, height: 1250 } });
page.on('pageerror', e => console.error('PAGE ERROR', e.message));
await page.goto(`http://localhost:${srv.address().port}/${page_}`); await page.waitForFunction(() => window.ready || window.err, null, { timeout: 60000 });
const err = await page.evaluate(() => window.err); if (err) console.error('ERR', err);
await page.locator('#c').screenshot({ path: path.join(HERE, out) }); console.log('saved', out); await browser.close(); srv.close();
