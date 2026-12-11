// Run after render-compact.mjs and render-screens.mjs; requires Chrome and ffmpeg.
import { chromium } from '/Users/farid/.npm/_npx/9833c18b2d85bc59/node_modules/playwright/index.mjs';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const root = path.resolve('public/projects');
const browser = await chromium.launch({ channel: 'chrome' });
const jobs = [
  ['xora-connect', 1, 390, 845, 8], ['xora-connect', 3, 390, 845, 8],
  ['astrnt-video-interview', 1, 390, 845, 8],
  ['gov-construction-monitoring', 3, 390, 845, 8],
  ['seo-pulse', 1, 1280, 800, 6], ['seo-pulse', 3, 1280, 800, 6],
];
try {
  for (const [slug, n, width, height, seconds] of jobs) {
    const page = await browser.newPage({ viewport: { width, height } });
    const dir = fs.mkdtempSync('/tmp/portfolio-motion-');
    if (slug === 'gov-construction-monitoring') {
      const image = fs.readFileSync(`${root}/${slug}/screen-3.png`).toString('base64');
      await page.setContent(`<style>*{box-sizing:border-box}body{margin:0;font:14px Arial;color:#111827}img{position:absolute;width:390px;height:845px}.weather{position:absolute;left:33px;top:323px;display:flex;gap:6px}.weather div{width:76px;height:75px;border:1px solid #718096;border-radius:5px;background:white;text-align:center;padding:12px 5px}.weather .on{background:#e5f3ee;border:2px solid #00875d}.progress{position:absolute;top:203px;bottom:75px;background:#f7f9fc;width:390px;padding:16px}.panel{background:white;border:1px solid #dce3ed;border-radius:12px;padding:18px;margin:16px 0}input{display:block;width:100%;padding:14px;margin:12px 0;font-size:22px;border:2px solid #00875d;border-radius:6px}progress{width:100%;accent-color:#00875d}</style><img src="data:image/png;base64,${image}"><div class="weather">${['☀<br>Cerah','☁<br>Berawan','●<br>Hujan Ringan','ϟ<br>Hujan Lebat'].map(x=>`<div>${x}</div>`).join('')}</div><section class="progress"><b>2. Progres Pekerjaan</b><div class="panel"><b>Pengecoran beton</b><p>Volume hari ini (m³)</p><input aria-label="Volume hari ini" readonly><p>Progres kumulatif</p><progress max="100"></progress><p class="value"></p></div><p>Ilustrasi pengisian laporan harian</p></section>`);
    } else {
      await page.goto(`file:///tmp/porto-screens/${slug}/screen-${n}.html`);
    }
    if (slug === 'astrnt-video-interview') {
      const instructions = fs.readFileSync('/tmp/porto-screens/astrnt-video-interview/screen-2.html', 'utf8');
      await page.evaluate(html => {
        const frame = document.createElement('iframe');
        frame.srcdoc = html;
        frame.id = 'instructions';
        frame.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0;display:none';
        document.body.append(frame);
      }, instructions);
    }
    if (slug === 'xora-connect' && n === 1) {
      await page.evaluate(() => document.querySelectorAll('.busmk').forEach((e,i) => {
        e.className = `busmk go ${['a','b','c','d'][i % 4]}`;
        e.style.removeProperty('left'); e.style.removeProperty('top');
        e.style.animationDelay = `${-i * 1.7}s`;
      }));
    }
    await page.evaluate(() => document.getAnimations().forEach(a => a.pause()));
    for (let i = 0; i < seconds * 10; i++) {
      await page.evaluate(({ slug, n, t }) => {
        document.getAnimations().forEach(a => { a.currentTime = t * 1000; });
        if (slug === 'astrnt-video-interview') {
          document.querySelector('.fld').textContent = t < .5 ? 'Enter Code' : 'DEMO24'.slice(0, Math.min(6, Math.floor(t * 2)));
          document.querySelector('.submit').style.background = t > 3 ? '#d8d5ff' : '#fff';
          document.querySelector('#instructions').style.display = t >= 3.8 ? 'block' : 'none';
        }
        if (slug === 'gov-construction-monitoring') {
          document.querySelectorAll('.weather div').forEach((e,i) => e.classList.toggle('on', i === Math.floor(t) % 3));
          document.querySelector('.progress').style.display = t < 3 ? 'none' : 'block';
          const volume = t < 4 ? '1' : t < 5 ? '12' : t < 6 ? '12.5' : '18.5';
          document.querySelector('input').value = volume;
          const percent = 42 + Number(volume);
          document.querySelector('progress').value = percent;
          document.querySelector('.value').textContent = `${percent.toFixed(1)}%`;
        }
        if (slug === 'seo-pulse' && n === 1) {
          const clicks = 7355 + Math.floor(t) * 37;
          const impressions = 172838 + Math.floor(t) * 826;
          const values = document.querySelectorAll('.kpi .v');
          values[0].textContent = clicks.toLocaleString('en-US');
          values[1].textContent = impressions.toLocaleString('en-US');
          values[2].textContent = `${(clicks / impressions * 100).toFixed(2)}%`;
        }
        if (slug === 'seo-pulse' && n === 3) {
          document.querySelectorAll('polyline').forEach(e => {
            const length = e.getTotalLength();
            e.style.strokeDasharray = `${length}`;
            e.style.strokeDashoffset = `${length * (1 - Math.min(1, t / 4))}`;
          });
          document.querySelectorAll('polygon').forEach(e => e.style.opacity = `${Math.min(1, t / 4)}`);
        }
      }, { slug, n, t: i / 10 });
      await page.screenshot({ path: `${dir}/${String(i).padStart(3, '0')}.png` });
    }
    assert.notDeepEqual(fs.readFileSync(`${dir}/000.png`), fs.readFileSync(`${dir}/040.png`), `${slug}: frames must change`);
    const out = `${root}/${slug}/screen-${n}`;
    fs.copyFileSync(`${dir}/040.png`, `${out}-still.png`);
    execFileSync('ffmpeg', ['-y','-loglevel','error','-framerate','10','-i',`${dir}/%03d.png`,'-filter_complex','[0:v]split[a][b];[a]palettegen=max_colors=256[p];[b][p]paletteuse=dither=none','-loop','0',`${out}.gif`]);
    console.log(`${slug}/${n}: animated frames verified`);
    await page.close();
    fs.rmSync(dir, { recursive: true });
  }
} finally { await browser.close(); }
