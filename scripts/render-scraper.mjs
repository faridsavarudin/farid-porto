/**
 * Screens for the ASTRNT job ingestion service, modelled on its real output
 * (startup banner and run log in /Volumes/Data Farid/scrapper/prosple-scraper/server.js).
 * Source names are replaced with generic labels on purpose; job rows are sample values.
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
const BANNER = term('job-ingestion — npm start', `<pre><span class="m">$ npm start</span>
<span class="b">╔════════════════════════════════════════════════════════════════════╗
║                   JOB INGESTION API SERVER                           ║
║                        Version 2.0.0                               ║
╚════════════════════════════════════════════════════════════════════╝</span>

<span class="g">✅ Server is running on: http://localhost:8002</span>

<span class="w">📋 Available Endpoints:</span>

   <span class="y">🇮🇩 Indonesia sources:</span>
   ├─ GET /api/ingest/source-a          - Source A Indonesia
   ├─ GET /api/ingest/source-b          - Source B Indonesia
   ├─ GET /api/ingest/source-c          - Source C Indonesia
   └─ GET /api/ingest/source-d          - Source D Indonesia

   <span class="y">🇵🇭 Philippines sources:</span>
   ├─ GET /api/ingest/source-a/ph       - Source A Philippines
   ├─ GET /api/ingest/source-b/ph       - Source B Philippines
   ├─ GET /api/ingest/source-c/ph       - Source C Philippines
   ├─ GET /api/ingest/source-e          - Source E Philippines
   └─ GET /api/ingest/source-f          - Source F Philippines

<span class="g">🎯 Server ready to accept requests!</span></pre>`);

/* 2. validation summary of one run (rules from the Laravel insert endpoint) */
const rules = [['Description under 50 words', 212], ['Missing or invalid company URL / logo', 97], ['Duplicate (company + title already exists)', 143], ['Company already registered on platform', 38], ['External apply URL on blocked domain', 51], ['No entry-level / internship keyword', 406]];
const VALID = term('job-ingestion — run summary', `<pre><span class="m">$ node run-batch.mjs --country=ID --dry-run</span>

<span class="w">📦 Collected: 1,842 postings from 4 sources</span>

<span class="y">🔍 Validation before submission</span>
${rules.map(([r, n]) => `   ├─ <span class="r">✗</span> ${r.padEnd(44)} <span class="r">${String(n).padStart(4)}</span>`).join('\n')}
   └─ <span class="g">✓</span> Passed all checks                            <span class="g"> 895</span>

<span class="y">🤖 AI enrichment (one call per job)</span>
   ├─ Company description generated                  318
   ├─ Location normalised to city                    895
   ├─ Industry classified                            895
   └─ Job title extracted from description            61

<span class="g">✅ Submitted 895 postings · 0 duplicates created · 3 retried after 503</span></pre>`, 'pre{font-size:14px}');

/* 3. animated run: four parallel scrapers (Batch 1) */
const lanes = ['Source A Indonesia', 'Source B Indonesia', 'Source C Indonesia', 'Source D Indonesia'];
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
</style></head><body><div class="bar"><i style="background:#ff5f56"></i><i style="background:#ffbd2e"></i><i style="background:#27c93f"></i><span>job-ingestion — npm start</span></div>
<div class="hd"><b>⚡ PERFORMANCE OPTIMIZED MODE</b> <span class="m">- Running sources in parallel!</span><br><span class="y">📍 BATCH 1: Running all Indonesia sources (4 parallel)</span></div>
<div class="lanes">${lanes.map((l, i) => `<div class="lane" data-i="${i}"><h4><span>${l}</span><span class="st m">running</span></h4><div class="pb"><i></i></div>
 <div class="ln" data-k="0"></div><div class="ln" data-k="1"></div><div class="ln" data-k="2"></div><div class="ln" data-k="3"></div><div class="ln" data-k="4"></div><div class="ln" data-k="5"></div></div>`).join('')}</div>
<div class="foot"><span class="done"></span></div></body></html>`;

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
const pages = [BANNER, VALID, RUN];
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
