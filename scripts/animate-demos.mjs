// Run after render-compact.mjs and render-screens.mjs; requires Chrome and ffmpeg.
import { chromium } from '/Users/farid/.npm/_npx/9833c18b2d85bc59/node_modules/playwright/index.mjs';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const root = path.resolve('public/projects');
const browser = await chromium.launch({ channel: 'chrome' });
const jobs = [
  ['nucoin', 1, 390, 845, 8], ['nucoin', 2, 390, 845, 8], ['nucoin', 3, 390, 845, 8],
  ['islamic-mind', 1, 390, 845, 8], ['islamic-mind', 2, 390, 845, 8], ['islamic-mind', 3, 390, 845, 8],
  ['gov-construction-monitoring', 2, 390, 845, 8],
  ['xora-connect', 2, 390, 845, 8],
  ['locoandroid', 2, 1024, 672, 9], ['jplmonitor', 2, 1024, 672, 6],
  ['xora-connect', 1, 390, 845, 8], ['xora-connect', 3, 390, 845, 8],
  ['astrnt-video-interview', 1, 390, 845, 8],
  ['gov-construction-monitoring', 3, 390, 845, 8],
  ['seo-pulse', 1, 1280, 800, 6], ['seo-pulse', 3, 1280, 800, 6],
];
try {
  for (const [slug, n, width, height, seconds] of jobs.filter(([slug,n]) => !process.argv[2] || process.argv[2].split(',').includes(`${slug}/${n}`))) {
    const page = await browser.newPage({ viewport: { width, height } });
    const dir = fs.mkdtempSync('/tmp/portfolio-motion-');
    if (slug === 'gov-construction-monitoring' && n === 2) {
      const image = fs.readFileSync(`${root}/${slug}/screen-2.png`).toString('base64');
      await page.setContent(`<style>*{box-sizing:border-box}body{margin:0;font:16px Arial;color:#152034}.login{position:absolute;inset:0}.login img{width:390px;height:845px}.field{position:absolute;left:76px;width:228px;height:28px;background:white;padding-top:5px;color:#182338}.email{top:527px}.password{top:616px}.keyboard{position:absolute;bottom:0;width:390px;background:#dce0e5;padding:10px 4px 20px}.row{display:flex;justify-content:center;gap:5px;margin:8px 0}.key{background:white;border-radius:5px;min-width:32px;padding:11px 4px;text-align:center;box-shadow:0 1px 1px #777}.space{width:210px}.submit{position:absolute;left:32px;top:731px;width:326px;height:52px;border-radius:8px;background:#00835e;color:white;display:grid;place-items:center}</style><div class="login"><img src="data:image/png;base64,${image}"><div class="field email"></div><div class="field password"></div><div class="submit">Masuk →</div></div><div class="keyboard">${['qwertyuiop','asdfghjkl','zxcvbnm'].map(row=>`<div class="row">${[...row].map(k=>`<span class="key">${k}</span>`).join('')}</div>`).join('')}<div class="row"><span class="key">123</span><span class="key space">spasi</span><span class="key">↵</span></div></div>`);
    } else if (slug === 'gov-construction-monitoring') {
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
    if (slug === 'islamic-mind' && n === 2) {
      const quiz = fs.readFileSync('/tmp/porto-screens/islamic-mind/screen-3.html', 'utf8');
      await page.evaluate(html => {
        const frame = document.createElement('iframe');
        frame.id = 'quiz'; frame.srcdoc = html;
        frame.style.cssText = 'position:absolute;inset:0;border:0;width:100%;height:100%;visibility:hidden';
        document.body.append(frame);
      }, quiz);
    }
    await page.evaluate(() => {
      document.querySelectorAll('.rlist .rcard').forEach(e => e.dataset.original = e.innerHTML);
    });
    for (let i = 0; i < seconds * 10; i++) {
      await page.evaluate(({ slug, n, t }) => {
        document.getAnimations().forEach(a => { a.currentTime = t * 1000; });
        if (slug === 'nucoin') {
          if (n === 1) document.querySelector('#total').textContent = `Rp ${Math.round(1250000 * Math.min(1,t/3)).toLocaleString('id-ID')}`;
          if (n === 3) {
            const profile = t >= 4;
            document.querySelector('header').textContent = `Zisnu Koin · ${profile ? 'Profile' : 'Transaksi'}`;
            document.querySelector('#transactions').style.display = profile ? 'none' : 'block';
            document.querySelector('#profile').style.display = profile ? 'block' : 'none';
            document.querySelector('main').style.transform = `translateX(${Math.max(0, 1-(t%4)*3)*30}px)`;
            document.querySelector('footer').textContent = profile ? 'Home · Donatur · Transaksi · [Profile]' : 'Home · Donatur · [Transaksi] · Profile';
          }
          if (n === 2) {
            document.querySelectorAll('.donor').forEach((e,i) => e.style.background = t > 1 && i === 1 ? '#d9f2e2' : 'white');
            document.querySelector('#detail').style.visibility = t >= 3 ? 'visible' : 'hidden';
            document.querySelector('#detail').style.transform = `translateY(${Math.max(0,1-(t-3)*3)*25}px)`;
          }
        }
        if (slug === 'islamic-mind' && n === 1) {
          const score = Math.round(80 * Math.min(1, t / 2.5));
          document.querySelector('.summary .vl').textContent = score;
          document.querySelector('.stat .val').textContent = Math.round(score / 10);
          document.querySelector('.top i').textContent = `You got ${Math.round(score/10)} answer correct!`;
          document.querySelector('.act').style.outline = t > 5 ? '3px solid #014F34' : '';
        }
        if (slug === 'islamic-mind' && n === 2) {
          document.querySelector('.menu2 .btn').style.outline = t > 1 && t < 3 ? '4px solid #FDD100' : '';
          const frame = document.querySelector('#quiz');
          frame.style.visibility = t >= 3 ? 'visible' : 'hidden';
          frame.style.transform = `translateX(${Math.max(0, 1-(t-3)*3)*100}%)`;
        }
        if (slug === 'islamic-mind' && n === 3) {
          const next = t >= 5;
          document.querySelector('.q .card').textContent = next ? 'Berapa jumlah rukun Islam?' : 'Berikut ini yang termasuk rukun Islam adalah …';
          document.querySelectorAll('.opt').forEach((e,i) => {
            e.lastChild.textContent = (next ? ['Tiga','Empat','Lima','Enam'] : ['Syahadat','Shalat','Zakat','Semua benar'])[i];
            const selected = next ? t > 6 && i === 2 : t > 1.5 && i === 3;
            e.style.background = selected ? '#bde7ca' : '#E6ECEA';
            e.style.outline = selected ? '2px solid #014F34' : '';
            e.querySelector('.radio i').style.background = selected ? '#014F34' : '#fff';
          });
          document.querySelectorAll('.dots .dot').forEach((e,i) => e.className = `dot ${i < (next ? 3 : 2) ? 'done' : i === (next ? 3 : 2) ? 'on' : ''}`);
          document.querySelector('.next').textContent = (!next && t > 2.5) || (next && t > 6.5) ? 'Correct! · Next' : 'Next';
        }
        if (slug === 'astrnt-video-interview') {
          document.querySelector('.fld').textContent = t < .5 ? 'Enter Code' : 'DEMO24'.slice(0, Math.min(6, Math.floor(t * 2)));
          document.querySelector('.submit').style.background = t > 3 ? '#d8d5ff' : '#fff';
          document.querySelector('#instructions').style.display = t >= 3.8 ? 'block' : 'none';
        }
        if (slug === 'gov-construction-monitoring' && n === 2) {
          const typing = t >= .5 && t < 6.3;
          const slide = Math.min(1, Math.max(0, (t - .5) * 4));
          document.querySelector('.login').style.transform = `translateY(${typing ? -260 * slide : 0}px)`;
          document.querySelector('.keyboard').style.transform = `translateY(${typing ? 100 * (1-slide) : 100}%)`;
          document.querySelector('.email').textContent = 'demo@example.com'.slice(0, Math.max(0, Math.floor((t-.8)*7)));
          document.querySelector('.password').textContent = '••••••••'.slice(0, Math.max(0, Math.floor((t-3.5)*5)));
          document.querySelector('.submit').textContent = t > 6.8 ? 'Memproses…' : 'Masuk →';
        }
        if (slug === 'xora-connect' && n === 1) {
          const stops = t >= 3 && t < 6;
          document.querySelectorAll('.seg > div').forEach((e,i) => e.classList.toggle('on', i === Number(stops)));
          document.querySelector('.search').lastChild.textContent = stops ? 'Cari halte...' : 'Cari rute...';
          document.querySelectorAll('.rlist .rcard').forEach((e,i) => {
            e.innerHTML = e.dataset.original;
            if (stops) { e.querySelector('.nm').textContent = ['Denpasar','Singaraja','Tabanan','Gianyar'][i]; e.querySelector('.mt').textContent = `${200+i*150} m · Halte terdekat`; }
            const selected = (t > 1.5 && t < 3 && i === 0) || (t > 4.5 && t < 6 && i === 1);
            e.style.background = selected ? '#d4efec' : '';
            e.style.outline = selected ? '2px solid #0D5C63' : '';
            e.style.transform = selected ? 'translateX(5px)' : '';
          });
        }
        if (slug === 'xora-connect' && n === 2) {
          const phase = Math.floor(t / 2) % 3;
          document.querySelectorAll('.cchip').forEach((e,i) => e.classList.toggle('on', i === phase));
          document.querySelectorAll('.res').forEach((e,i) => {
            e.style.transform = `translateX(${Math.max(0, 1-(t%2)*4)*35}px)`;
            e.style.opacity = `${.4+.6*Math.min(1,(t%2)*4)}`;
            e.style.outline = i === phase ? '2px solid #0D5C63' : '';
          });
        }
        if (slug === 'locoandroid') {
          const phase = Math.floor(t / 3);
          const color = phase === 1 ? '255,0,0' : '250,204,21';
          const pulse = .12 + .28 * (1-Math.abs((t % 1.8)/.9-1));
          const panel = document.querySelector('.near');
          panel.classList.remove('sos');
          panel.style.background = phase === 0 ? '#111827' : `radial-gradient(ellipse, #111827, rgba(${color},${pulse}))`;
          panel.style.borderColor = phase === 0 ? '#344155' : `rgba(${color},.8)`;
          document.querySelector('.sosbanner').style.visibility = phase === 1 ? 'visible' : 'hidden';
          document.querySelectorAll('.lamp').forEach(e => e.classList.toggle('on', phase === 1 ? e.classList.contains('r') : phase === 2 && e.classList.contains('y')));
          document.querySelectorAll('.row').forEach((e,i) => {
            e.style.background = phase === 0 ? '#172235' : `rgba(${color},${pulse})`;
            e.style.borderColor = phase === 0 ? '#344155' : `rgba(${color},.6)`;
            const badge = e.querySelector('.badge');
            if (badge) { badge.textContent = ['NORMAL', 'BAHAYA', 'WASPADA'][phase]; badge.style.background = phase === 0 ? '#344155' : `rgb(${color})`; badge.style.color = phase === 2 ? '#111827' : '#fff'; }
            e.querySelector('.nm').textContent = ['JPL 184 Cicalengka','JPL 188 Haurpugur','JPL 192 Nagreg','JPL 197 Lebakjero','JPL 201 Leles','JPL 205 Cibatu'][(i+phase)%6];
          });
        }
        if (slug === 'jplmonitor' && n === 2) {
          document.querySelector('.tint').style.background = `rgba(239,68,68,${.08+.28*(1-Math.abs((t%1.8)/.9-1))})`;
        }
        if (slug === 'gov-construction-monitoring' && n === 3) {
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
    fs.mkdirSync(`${root}/${slug}`, { recursive: true });
    fs.copyFileSync(`${dir}/040.png`, `${out}-still.png`);
    execFileSync('ffmpeg', ['-y','-loglevel','error','-framerate','10','-i',`${dir}/%03d.png`,'-filter_complex','[0:v]split[a][b];[a]palettegen=max_colors=256[p];[b][p]paletteuse=dither=none','-loop','0',`${out}.gif`]);
    console.log(`${slug}/${n}: animated frames verified`);
    await page.close();
    fs.rmSync(dir, { recursive: true });
  }
} finally { await browser.close(); }
