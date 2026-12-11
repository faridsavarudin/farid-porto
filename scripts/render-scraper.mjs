/**
 * Screens for the ASTRNT job scraper service, built from its real output:
 * the startup banner and GET / endpoint index in
 * /Volumes/Data Farid/scrapper/prosple-scraper/server.js, and the per-job log lines
 * from linkedinscrapper.js. Job rows in the animated run are sample values.
 *
 *   node scripts/render-scraper.mjs
 */
import { chromium } from '/Users/farid/.npm/_npx/9833c18b2d85bc59/node_modules/playwright/index.mjs';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import assert from 'node:assert/strict';

const OUT = '/Users/farid/farid-porto/public/projects/astrnt-job-scraper';
fs.mkdirSync(OUT, { recursive: true });
const MONO = 'ui-monospace,"SF Mono",Menlo,Consolas,monospace';
const FONT = '-apple-system,"Helvetica Neue",Arial,sans-serif';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const term = (title, body, extra = '') => `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
body{width:1280px;height:800px;overflow:hidden;background:#0d1117;color:#c9d1d9;font-family:${MONO};font-size:15px;line-height:1.5}
.bar{height:44px;background:#161b22;border-bottom:1px solid #30363d;display:flex;align-items:center;padding:0 16px;gap:8px;font-family:${FONT};font-size:13px;color:#8b949e}
.bar i{width:12px;height:12px;border-radius:50%;display:block}.bar span{margin-left:12px}
pre{padding:22px 28px;white-space:pre;font:inherit}
.g{color:#3fb950}.y{color:#d29922}.b{color:#58a6ff}.m{color:#8b949e}.w{color:#f0f6fc}.r{color:#f85149}
${extra}</style></head><body><div class="bar"><i style="background:#ff5f56"></i><i style="background:#ffbd2e"></i><i style="background:#27c93f"></i><span>${title}</span></div>${body}</body></html>`;

/* 1. startup banner, verbatim from server.js */
const BANNER = term('prosple-scraper — npm start', `<pre><span class="m">$ npm start</span>
<span class="b">╔════════════════════════════════════════════════════════════════════╗
║                   JOB SCRAPER API SERVER                           ║
║                        Version 2.0.0                               ║
╚════════════════════════════════════════════════════════════════════╝</span>

<span class="g">✅ Server is running on: http://localhost:8002</span>

<span class="w">📋 Available Endpoints:</span>

   <span class="y">🇮🇩 Indonesia Scrapers:</span>
   ├─ GET /api/scrapping/jobstreet          - JobStreet Indonesia
   ├─ GET /api/scrapping/prosple?country=ID - Prosple Indonesia
   ├─ GET /api/scrapping/linkedin           - LinkedIn Indonesia
   └─ GET /api/scrapping/disnaker           - Disnaker Indonesia

   <span class="y">🇵🇭 Philippines Scrapers:</span>
   ├─ GET /api/scrapping/jobstreet/ph       - JobStreet Philippines
   ├─ GET /api/scrapping/prosple/ph         - Prosple Philippines
   ├─ GET /api/scrapping/linkedin/ph        - LinkedIn Philippines
   ├─ GET /api/scrapping/bossjob            - BossJob Philippines
   └─ GET /api/scrapping/jobs180            - Jobs180 Philippines

<span class="g">🎯 Server ready to accept requests!</span></pre>`);

/* 2. GET / endpoint index (JSON from server.js) */
const ep = [['jobstreet_indonesia', '/api/scrapping/jobstreet', 'Scrape jobs from JobStreet Indonesia'], ['jobstreet_philippines', '/api/scrapping/jobstreet/ph', 'Scrape jobs from JobStreet Philippines'],
  ['prosple_indonesia', '/api/scrapping/prosple?country=ID', 'Scrape jobs from Prosple Indonesia'], ['prosple_philippines', '/api/scrapping/prosple/ph', 'Scrape jobs from Prosple Philippines'],
  ['bossjob_philippines', '/api/scrapping/bossjob', 'Scrape jobs from BossJob Philippines'], ['jobs180_philippines', '/api/scrapping/jobs180', 'Scrape jobs from Jobs180 Philippines'],
  ['linkedin_indonesia', '/api/scrapping/linkedin', 'Scrape jobs from LinkedIn Indonesia'], ['disnaker_indonesia', '/api/scrapping/disnaker', 'Scrape jobs from Disnaker Indonesia']];
const json = `{\n  <span class="b">"message"</span>: <span class="g">"Job Scraper API Server"</span>,\n  <span class="b">"version"</span>: <span class="g">"2.0.0"</span>,\n  <span class="b">"endpoints"</span>: {\n${ep.map(([k, u, d]) => `    <span class="b">"${k}"</span>: { <span class="b">"url"</span>: <span class="g">"${esc(u)}"</span>, <span class="b">"method"</span>: <span class="g">"GET"</span>,\n      <span class="b">"description"</span>: <span class="g">"${d}"</span> }`).join(',\n')}\n  }\n}`;
const INDEX = term('localhost:8002/', `<pre><span class="m">$ curl http://localhost:8002/</span>\n${json}</pre>`, 'pre{font-size:13.5px;line-height:1.45}');

/* 3. animated run: four parallel scrapers (Batch 1) */
const lanes = ['JobStreet Indonesia', 'Prosple Indonesia', 'LinkedIn Indonesia', 'Disnaker Indonesia'];
const RUN = `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
body{width:1280px;height:800px;overflow:hidden;background:#0d1117;color:#c9d1d9;font-family:${MONO};font-size:14px;line-height:1.5}
.bar{height:44px;background:#161b22;border-bottom:1px solid #30363d;display:flex;align-items:center;padding:0 16px;gap:8px;font-family:${FONT};font-size:13px;color:#8b949e}
.bar i{width:12px;height:12px;border-radius:50%}.bar span{margin-left:12px}
.hd{padding:20px 28px 6px}.hd b{color:#f0f6fc}.g{color:#3fb950}.y{color:#d29922}.m{color:#8b949e}.b{color:#58a6ff}
.lanes{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:12px 28px}
.lane{border:1px solid #30363d;border-radius:8px;padding:14px 16px;background:#0d1117;min-height:290px;overflow:hidden}
.lane h4{font-size:14px;color:#f0f6fc;display:flex;justify-content:space-between;margin-bottom:10px}
.pb{height:6px;border-radius:3px;background:#21262d;margin:8px 0 12px;overflow:hidden}.pb i{display:block;height:100%;background:#3fb950;width:0}
.ln{white-space:pre;font-size:13px;color:#8b949e}.ln.on{color:#c9d1d9}
.foot{padding:4px 28px;color:#8b949e}
</style></head><body><div class="bar"><i style="background:#ff5f56"></i><i style="background:#ffbd2e"></i><i style="background:#27c93f"></i><span>prosple-scraper — npm start</span></div>
<div class="hd"><b>⚡ PERFORMANCE OPTIMIZED MODE</b> <span class="m">- Running scrapers in parallel!</span><br><span class="y">📍 BATCH 1: Running ALL Indonesia Scrapers (4 parallel)</span></div>
<div class="lanes">${lanes.map((l, i) => `<div class="lane" data-i="${i}"><h4><span>${l}</span><span class="st m">running</span></h4><div class="pb"><i></i></div>
 <div class="ln" data-k="0"></div><div class="ln" data-k="1"></div><div class="ln" data-k="2"></div><div class="ln" data-k="3"></div><div class="ln" data-k="4"></div><div class="ln" data-k="5"></div></div>`).join('')}</div>
<div class="foot"><span class="done"></span></div></body></html>`;

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
const pages = [BANNER, INDEX, RUN];
for (let n = 1; n <= 3; n++) { await page.setContent(pages[n - 1]); await page.screenshot({ path: `${OUT}/screen-${n}.png` }); }

const dir = fs.mkdtempSync('/tmp/scraper-motion-');
await page.setContent(RUN);
const SECS = 8;
for (let i = 0; i < SECS * 10; i++) {
  await page.evaluate((t) => {
    const total = [18, 24, 20, 12];
    document.querySelectorAll('.lane').forEach((lane, li) => {
      const speed = [1.0, 0.8, 0.55, 1.3][li];
      const done = Math.min(total[li], Math.floor(t * speed * 3));
      const finished = done >= total[li];
      lane.querySelector('.pb i').style.width = `${(done / total[li]) * 100}%`;
      const st = lane.querySelector('.st');
      st.textContent = finished ? '✅ done' : 'running'; st.className = `st ${finished ? 'g' : 'm'}`;
      const rows = [];
      for (let k = Math.max(1, done - 4); k <= Math.min(total[li], done + 1); k++) rows.push(k);
      lane.querySelectorAll('.ln').forEach((el, k) => {
        const j = rows[k];
        el.className = 'ln' + (j === done + 1 || !j ? '' : ' on');
        el.textContent = j ? `📄 Processing job ${j}/${total[li]}${j <= done ? '  ✅ posted' : '  …'}` : '';
      });
    });
    const all = [...document.querySelectorAll('.lane .st')].every((e) => e.textContent.includes('done'));
    document.querySelector('.done').innerHTML = all ? '<span class="g">✅ Batch 1 completed!</span>' : `<span class="m">⏰ elapsed ${(t).toFixed(1)}s (sped up)</span>`;
  }, i / 10);
  await page.screenshot({ path: `${dir}/${String(i).padStart(3, '0')}.png` });
}
assert.notDeepEqual(fs.readFileSync(`${dir}/000.png`), fs.readFileSync(`${dir}/040.png`), 'frames must change');
fs.copyFileSync(`${dir}/040.png`, `${OUT}/screen-3-still.png`);
fs.copyFileSync(`${dir}/040.png`, `${OUT}/screen-3.png`);
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '10', '-i', `${dir}/%03d.png`, '-filter_complex', '[0:v]split[a][b];[a]palettegen=max_colors=128[p];[b][p]paletteuse=dither=none', '-loop', '0', `${OUT}/screen-3.gif`]);
fs.rmSync(dir, { recursive: true });
fs.rmSync(`${OUT}/screen-3.png`);
await browser.close();
console.log(fs.readdirSync(OUT).map((f) => `${f} ${fs.statSync(`${OUT}/${f}`).size / 1024 | 0}KB`).join('\n'));
