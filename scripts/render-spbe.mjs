/**
 * Screens for the SPBE governance app (Flutter, BLoC), built from its real UI
 * source: /Volumes/Data Farid/latihan/flutter-repo (lib/feature/*, lib/common/*).
 * Strings, colours (CustomColor), radii and assets are taken verbatim.
 *
 *   node scripts/render-spbe.mjs
 *
 * Writes /public/projects/spbe-tata-kelola/screen-{1..3}.png, screen-2/3.gif (+ -still.png).
 */
import { chromium } from '/Users/farid/.npm/_npx/9833c18b2d85bc59/node_modules/playwright/index.mjs';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import assert from 'node:assert/strict';

const SRC = '/Volumes/Data Farid/latihan/flutter-repo/assets/images';
const OUT = '/Users/farid/farid-porto/public/projects/spbe-tata-kelola';
fs.mkdirSync(OUT, { recursive: true });
const png = (p) => `data:image/png;base64,${fs.readFileSync(p).toString('base64')}`;
const jpg = (p) => `data:image/jpeg;base64,${fs.readFileSync(p).toString('base64')}`;
const BG = png(`${SRC}/main_banner_bg.png`), LOGO = png(`${SRC}/spbe_logo_white.png`);
const RECAPTCHA = png(`${SRC}/recaptcha_logo.png`), FOOTER = jpg(`${SRC}/img_footer_login.png`);
const ic = (n) => png(`${SRC}/icons/${n}.png`);

// CustomColor (lib/common/ui/custom_color.dart)
const C = { red: '#E24748', blue: '#1C3484', blue40: '#075EAE', black: '#000', gray: 'rgba(0,0,0,.6)', mediumGray: 'rgba(0,0,0,.3)',
  hint: '#CCCCCC', n40: '#F0F0F0', n50: '#D9D9D9', n70: '#8C8C8C', n100: '#262626', draft: '#C0C0C0', approved: '#54BF68', redText: '#EC8671', defaultBlack: '#214F5E' };
const FONT = '-apple-system,"SF Pro Display","Helvetica Neue",Roboto,Arial,sans-serif';
const svg = (d, size = 24, color = C.defaultBlack) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = {
  person: '<circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  home: '<path d="M4 11 12 4l8 7v9H4Z" fill="currentColor" stroke="none"/>',
  bell: '<path d="M18 8a6 6 0 1 0-12 0c0 6-2 7-2 7h16s-2-1-2-7"/><path d="M10.3 21a2 2 0 0 0 3.4 0"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
  chev: '<path d="m15 5-7 7 7 7"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
};

const shell = (body, extra = '') => `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
body{position:relative;width:390px;height:845px;overflow:hidden;font-family:${FONT};-webkit-font-smoothing:antialiased;color:${C.black};background:#fff}
.bg{position:absolute;inset:0;width:390px;height:845px;object-fit:cover}
.wrap{position:absolute;inset:0;padding:20px}
.hdr{display:flex;align-items:center;gap:20px}.hdr img{width:60px;height:60px}
.hdr b{color:#fff;font-size:18px;line-height:1.25;white-space:pre-line}
.card{background:#fff;border-radius:10px;padding:20px;box-shadow:0 5px 5px rgba(0,0,0,.1)}
.shadowbox{background:#fff;border-radius:10px;box-shadow:0 5px 5px rgba(0,0,0,.1)}
.btn{display:grid;place-items:center;height:44px;border-radius:10px;background:${C.blue};color:#fff;font-size:14px}
${extra}</style></head><body>${body}</body></html>`;

/* ---------- 1. Login (lib/feature/login/ui/screen/login_screen.dart) ---------- */
const LOGIN = shell(`
<img class="bg" src="${BG}">
<div class="wrap">
  <div class="hdr"><img src="${LOGO}"><b>Manajemen dan\nTata Kelola SPBE</b></div>
  <div style="height:30px"></div>
  <div class="card" style="text-align:center">
    <b style="font-size:18px">Halo</b>
    <p style="margin-top:20px;font-size:16px;font-weight:700;color:${C.mediumGray};line-height:1.3">Selamat datang di Aplikasi Manajemen dan Tata Kelola SPBE</p>
    <p style="margin-top:30px;font-size:16px;font-weight:700">Silahkan masuk untuk melanjutkan</p>
    <div class="field">${svg(I.person)}<span class="hint">Masukan nomor induk pegawai anda</span></div>
    <div class="field">${svg(I.lock)}<span class="hint">Masukan kata sandi anda</span><span style="margin-left:auto">${svg(I.eye, 22, C.mediumGray)}</span></div>
    <p style="margin-top:20px;text-align:left;font-size:14px;color:${C.gray}">Verifikasi Captcha</p>
    <div class="captcha"><span class="cb"></span><span style="flex:1;text-align:left;font-size:20px;color:${C.mediumGray}">Saya bukan robot</span><img src="${RECAPTCHA}" style="width:44px;height:44px"></div>
    <div style="display:flex;align-items:center;margin-top:20px"><span class="cb cb--sm"></span><span style="flex:1;text-align:left;font-size:14px;color:${C.mediumGray};margin-left:8px">Ingat Saya</span><span style="font-size:14px;color:#448AFF">Lupa kata sandi?</span></div>
    <div class="btn" style="margin-top:20px">Login</div>
    <img src="${FOOTER}" style="width:300px;height:70px;object-fit:contain;margin-top:60px">
  </div>
</div>`, `
.field{display:flex;align-items:center;gap:10px;margin-top:16px;padding:12px 15px;border-radius:10px;background:#fff;box-shadow:0 5px 5px rgba(0,0,0,.1);min-height:50px}
.hint{font-size:12px;color:${C.hint}}
.captcha{display:flex;align-items:center;gap:10px;margin-top:20px;padding:10px 12px;border-radius:10px;border:1px solid ${C.n40};background:#fafafa}
.cb{width:24px;height:24px;border:2px solid ${C.mediumGray};border-radius:4px;background:#fff;flex:none}.cb--sm{width:18px;height:18px}`);

/* ---------- 2. Dashboard (lib/feature/dashboard/ui/screen/dashboard_screen.dart + home bottom nav) ---------- */
const menu = [['Peta Rencana', 'ic_doughnut_chart'], ['Tata Kerja', 'ic_work_bag'], ['Pemantauan dan Evaluasi', 'ic_calendar'], ['Manajemen Resiko', 'ic_shield'], ['Manajemen Perubahan', 'ic_bar_chart'], ['Master', 'ic_bar_chart']];
const nav = (label, icon, on, badge = 0) => `<div class="nv" style="color:${on ? C.red : C.mediumGray}">${svg(icon, 24, on ? C.red : C.mediumGray)}<span>${label}</span>${badge ? `<i>${badge}</i>` : ''}</div>`;
const DASH = shell(`
<img class="bg" src="${BG}">
<div class="wrap" style="padding:0;display:flex;flex-direction:column">
  <div style="padding:20px"><div class="hdr"><img src="${LOGO}"><b>Manajemen dan\nTata Kelola SPBE</b></div>
    <p style="margin-top:20px;color:#fff;font-size:18px;font-weight:500">Halo</p>
    <p style="margin-top:10px;color:#fff;font-size:14px">Selamat datang di Aplikasi Manajemen dan Tata Kelola SPBE</p></div>
  <div style="height:20px"></div>
  <div class="sheet"><b style="font-size:18px;font-weight:500">Menu Utama</b>
    ${menu.map(([t, i]) => `<div class="mn" data-t="${t}"><img src="${ic(i)}"><span>${t}</span></div>`).join('')}
  </div>
  <div class="nav">${nav('Beranda', I.home, true)}${nav('Notifikasi', I.bell, false, 1)}${nav('Akun', I.person, false)}${nav('Pengaturan', I.gear, false)}</div>
</div>
<div class="scrim"><div class="dlg">
  <div style="text-align:right">${svg(I.close, 20, C.n50)}</div>
  <b style="display:block;font-size:20px;font-weight:600;margin:0 0 25px">Pemantauan dan Evaluasi</b>
  <div class="ob">Pengisian Tauval</div><div class="ob">Penilaian Tauval</div><div class="ob">Penilaian Tauval (Review)</div>
</div></div>`, `
.sheet{flex:1;background:#fff;border-radius:16px 16px 0 0;padding:20px;overflow:hidden}
.mn{display:flex;align-items:center;gap:10px;margin:10px 0;padding:15px 15px 10px;border-radius:15px;background:#fff;box-shadow:0 2px 5px rgba(0,0,0,.1);font-size:14px;transition:background .2s}
.mn img{width:50px;height:50px;object-fit:contain}
.nav{height:80px;background:#fff;border-top:1px solid rgba(0,0,0,.1);display:flex}
.nv{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:11px;position:relative}
.nv i{position:absolute;top:13px;right:calc(50% - 22px);width:16px;height:16px;border-radius:50%;background:${C.redText};color:#fff;font-size:10px;font-style:normal;display:grid;place-items:center}
.scrim{position:absolute;inset:0;background:rgba(0,0,0,.54);display:grid;place-items:center;padding:20px;opacity:0}
.dlg{width:100%;background:#fff;border-radius:15px;padding:10px 20px 10px;transform:scale(.9)}
.ob{border:1px solid ${C.n100};border-radius:15px;padding:10px;text-align:center;font-size:14px;color:${C.n100};margin-bottom:10px;transition:background .2s}`);

/* ---------- 3. Pengisian Tauval (lib/feature/pengisian_tauval/ui/screen/pengisian_tauval_screen.dart) ---------- */
const domains = [
  ['Domain Kebijakan Internal SPBE', 'Aspek Kebijakan Internal Tata Kelola SPBE', 'Indikator 1 Kebijakan Internal Arsitektur SPBE Instansi Pusat/Pemerintah Daerah', false],
  ['Domain Tata Kelola SPBE', 'Aspek Perencanaan Strategis SPBE', 'Indikator 11 Arsitektur SPBE Instansi Pusat/Pemerintah Daerah', true],
  ['Domain Manajemen SPBE', 'Aspek Penerapan Manajemen SPBE', 'Indikator 20 Penerapan Manajemen Risiko SPBE', true],
];
const dcard = ([d, a, i, filled], k) => `<div class="dc" data-k="${k}">
  <div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start"><b style="font-size:18px;line-height:1.25">${d}</b><span class="chip ${filled ? 'ok' : ''}">${filled ? 'Sudah Diisi' : 'Belum Diisi'}</span></div>
  <hr><b class="lbl">Aspek</b><p>${a}</p><b class="lbl" style="margin-top:16px">Indikator</b><p>${i}</p><hr>
  <div class="ob">${filled ? 'Ubah Indeks Kematangan' : 'Isi Indeks Kematangan'}</div></div>`;
const TAUVAL = shell(`
<div style="display:flex;flex-direction:column;height:845px;background:#fff">
  <div class="bar">${svg(I.chev, 33, '#fff')}<span>Pengisian TAUVAL</span></div>
  <div class="tabs shadowbox"><div>Pertanyaan Umum</div><div class="on">Indeks Kematangan</div></div>
  <div class="list">${domains.map(dcard).join('')}</div>
  <div style="padding:8px 20px 20px"><div class="btn" style="background:${C.blue40};height:auto;padding:15px">Submit</div></div>
</div>`, `
.bar{height:56px;background:${C.red};color:#fff;display:flex;align-items:center;gap:4px;padding-left:10px;font-size:20px;font-weight:500}
.tabs{display:flex;margin:2px 0 0;border-radius:0}.tabs div{flex:1;text-align:center;padding:14px 0;font-size:14px;color:${C.n70};border-bottom:3px solid transparent}.tabs .on{color:#000;border-color:#000}
.list{flex:1;overflow:hidden;padding:13px 20px 0}
.dc{background:#fff;border:1px solid ${C.n40};border-radius:20px;padding:20px;margin:0 2px 25px;box-shadow:0 5px 5px rgba(0,0,0,.1)}
.dc hr{border:0;border-top:1px solid ${C.n50};margin:16px 0}
.lbl{display:block;font-size:12px;font-weight:700}.dc p{font-size:12px;line-height:1.5}
.chip{flex:none;padding:6px;border-radius:8px;border:2px solid ${C.draft};color:${C.draft};font-size:12px;font-weight:700;background:#fff}.chip.ok{border-color:${C.approved};color:${C.approved}}
.ob{margin-top:0;border:2px solid ${C.blue40};border-radius:8px;padding:10px;text-align:center;font-size:12px;font-weight:700;color:${C.blue40}}`);

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 390, height: 845 }, deviceScaleFactor: 1 });
const stills = [LOGIN, DASH, TAUVAL];
for (let n = 1; n <= 3; n++) {
  await page.setContent(stills[n - 1]);
  await page.screenshot({ path: `${OUT}/screen-${n}.png` });
}

/* ---------- motion: 2 = open "Pemantauan dan Evaluasi" dialog, 3 = fill the first domain ---------- */
const gif = async (n, seconds, step) => {
  const dir = fs.mkdtempSync('/tmp/spbe-motion-');
  await page.setContent(stills[n - 1]);
  for (let i = 0; i < seconds * 10; i++) {
    await page.evaluate(step, i / 10);
    await page.screenshot({ path: `${dir}/${String(i).padStart(3, '0')}.png` });
  }
  assert.notDeepEqual(fs.readFileSync(`${dir}/000.png`), fs.readFileSync(`${dir}/040.png`), `screen-${n}: frames must change`);
  fs.copyFileSync(`${dir}/040.png`, `${OUT}/screen-${n}-still.png`);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '10', '-i', `${dir}/%03d.png`, '-filter_complex', '[0:v]split[a][b];[a]palettegen=max_colors=256[p];[b][p]paletteuse=dither=none', '-loop', '0', `${OUT}/screen-${n}.gif`]);
  fs.rmSync(dir, { recursive: true });
};
await gif(2, 8, (t) => {
  const tap = t > 1 && t < 1.6;
  document.querySelector('.mn[data-t="Pemantauan dan Evaluasi"]').style.background = tap ? '#f0f0f0' : '#fff';
  const k = Math.min(1, Math.max(0, (t - 1.6) * 4));
  const scrim = document.querySelector('.scrim');
  scrim.style.opacity = t < 7.2 ? k : Math.max(0, 1 - (t - 7.2) * 3);
  document.querySelector('.dlg').style.transform = `scale(${0.9 + 0.1 * k})`;
  document.querySelectorAll('.ob').forEach((e, i) => { const on = i === 0 && t > 4.5 && t < 5.2; e.style.background = on ? '#e8e8e8' : '#fff'; });
});
await gif(3, 8, (t) => {
  const card = document.querySelector('.dc[data-k="0"]');
  const btn = card.querySelector('.ob');
  btn.style.background = t > 1.5 && t < 2.1 ? '#e6f0f8' : '#fff';
  const filled = t >= 4;
  const chip = card.querySelector('.chip');
  chip.className = `chip ${filled ? 'ok' : ''}`;
  chip.textContent = filled ? 'Sudah Diisi' : 'Belum Diisi';
  btn.textContent = filled ? 'Ubah Indeks Kematangan' : 'Isi Indeks Kematangan';
  const submit = document.querySelector('.btn');
  submit.style.background = t > 6.5 ? '#0a4f8f' : '#075EAE';
});
await browser.close();
console.log(fs.readdirSync(OUT).map((f) => `${f} ${fs.statSync(`${OUT}/${f}`).size / 1024 | 0}KB`).join('\n'));
