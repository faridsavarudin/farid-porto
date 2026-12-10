/**
 * Builds static screens for the Android/Compose projects from their real UI
 * source (verbatim strings, theme colours, section order) as HTML, so Playwright
 * can screenshot them. No Gradle, SDK, emulator or device involved.
 *
 *   node scripts/render-screens.mjs
 *
 * Evidence for every string/colour: .playwright-mcp/spec-<slug>.json
 * Writes /tmp/porto-screens/<slug>/screen-N.html (1024x672 tablet, 390x845 phone).
 */
import fs from 'node:fs';
import path from 'node:path';

const OUT = '/tmp/porto-screens';
const FONT = 'Roboto,"Helvetica Neue",Helvetica,Arial,sans-serif';
const MONO = 'ui-monospace,"SF Mono",Menlo,Consolas,monospace';

/* ---------- icons (Feather, MIT) ---------- */
const svg = (d, size = 16, w = 2) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const IC = {
  pin: '<path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
  warn: '<path d="M12 3 2 20h20L12 3Z"/><path d="M12 9v5"/><circle cx="12" cy="17.5" r=".7" fill="currentColor" stroke="none"/>',
  camera: '<path d="M4 7h3l2-2h6l2 2h3v12H4Z"/><circle cx="12" cy="13" r="3.4"/>',
  bell: '<path d="M18 8a6 6 0 1 0-12 0c0 6-2 7-2 7h16s-2-1-2-7"/><path d="M10.3 21a2 2 0 0 0 3.4 0"/>',
  wifi: '<path d="M2 8.8a16 16 0 0 1 20 0"/><path d="M5.5 12.4a11 11 0 0 1 13 0"/><path d="M9 16a6 6 0 0 1 6 0"/><circle cx="12" cy="19.5" r=".8" fill="currentColor" stroke="none"/>',
  router: '<rect x="3" y="13" width="18" height="8" rx="2"/><path d="M7 13V9a5 5 0 0 1 10 0v4"/><circle cx="7.5" cy="17" r=".8" fill="currentColor" stroke="none"/><circle cx="11" cy="17" r=".8" fill="currentColor" stroke="none"/>',
  out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  swap: '<path d="M8 4 4 8l4 4"/><path d="M4 8h13"/><path d="M16 20l4-4-4-4"/><path d="M20 16H7"/>',
  filter: '<path d="M3 5h18l-7 8v6l-4 2v-8Z"/>',
  chev: '<path d="m9 5 7 7-7 7"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  check: '<path d="m4 12.5 5 5L20 6.5"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  gps: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
  batt: '<rect x="2" y="8" width="17" height="8" rx="2"/><path d="M21 11v2"/><rect x="4.5" y="10.5" width="10" height="3" rx=".6" fill="currentColor" stroke="none"/>',
  volume: '<path d="M4 9h3l5-4v14l-5-4H4Z"/><path d="M16 8.5a5 5 0 0 1 0 7"/><path d="M18.5 6a8.5 8.5 0 0 1 0 12"/>',
  play: '<path d="M7 4.5 19 12 7 19.5Z"/>',
  route: '<circle cx="6" cy="5" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M6 7.5v4a3 3 0 0 0 3 3h6a3 3 0 0 1 3 3v.5"/>',
};

const dir = (slug) => {
  const d = path.join(OUT, slug);
  fs.mkdirSync(d, { recursive: true });
  return d;
};

/* =========================================================================
   LOCOAndroid — id.kai.loco, dark, fixed landscape driver tablet
   ========================================================================= */
const LOCO = {
  bg: '#0A1628', surface: '#1A2744', accent: '#22C55E', muted: '#8FA3BF',
  warn: '#F59E0B', danger: '#EF4444', yellow: '#FACC15', sos: '#FF3B3F',
};

const locoShell = (inner, right = '') => `<!doctype html><html><head><meta charset="utf-8"><style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{width:1024px;height:672px;overflow:hidden;background:${LOCO.bg};color:#fff;font-family:${FONT};-webkit-font-smoothing:antialiased;display:flex;flex-direction:column}
  .top{height:82px;flex:none;display:flex;align-items:center;gap:13px;padding:0 16px;background:rgba(15,30,53,.94);border-bottom:1px solid rgba(255,255,255,.08)}
  .brand{width:42px;height:42px;border-radius:11px;background:#fff;color:#0A1628;display:grid;place-items:center;font-size:12px;font-weight:900;letter-spacing:.3px}
  .ttl{font-size:19px;font-weight:700;letter-spacing:-.2px}
  .sub{font-size:11px;color:${LOCO.muted};margin-top:2px;letter-spacing:.2px}
  .date{font-size:12.5px;font-weight:700;margin-left:4px}
  .sp{margin-left:auto}
  .clock{font-family:${MONO};font-size:20px;font-weight:700;letter-spacing:1.5px;color:#4ADE80}
  .mins{font-size:10.5px;color:${LOCO.muted};margin-top:1px}
  .online{display:flex;align-items:center;gap:6px;border-radius:999px;padding:6px 11px;background:rgba(34,197,94,.15);color:#22C55E;font-size:11px;font-weight:700}
  .ico{width:32px;height:32px;border-radius:9px;background:rgba(255,255,255,.06);display:grid;place-items:center;color:#C7D3E2}
  .prof{display:flex;align-items:center;gap:9px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.07);border-radius:999px;padding:5px 11px 5px 5px}
  .av{width:32px;height:32px;border-radius:50%;background:${LOCO.accent};color:#06210F;display:grid;place-items:center;font-weight:800;font-size:11.5px}
  .pn{font-size:12px;font-weight:700}.pr{font-size:10px;color:${LOCO.muted};margin-top:1px}
  .out{color:#EF4444;margin-left:2px}
  main{flex:1;display:flex;gap:13px;padding:13px 14px 14px;min-height:0}
  .col{display:flex;flex-direction:column;gap:12px;min-height:0}
  .near{position:relative;flex:1;border-radius:16px;border:1px solid rgba(245,158,11,.45);
        background:radial-gradient(115% 130% at 18% 4%,rgba(245,158,11,.20),rgba(17,24,39,.92) 62%),#111827;
        padding:20px 22px;display:flex;flex-direction:column;gap:14px;overflow:hidden}
  .near.sos{isolation:isolate;border-color:rgba(255,0,0,.35);box-shadow:0 0 0 1px rgba(255,0,0,.1),0 0 26px rgba(255,59,63,.1);
        background:radial-gradient(115% 130% at 18% 4%,rgba(255,59,63,.08),rgba(20,24,36,.94) 62%),#111827;
        animation:sosBorder .9s linear infinite alternate}
  .near.sos::before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;pointer-events:none;
        background:radial-gradient(115% 130% at 18% 4%,transparent 30%,rgba(255,59,63,.40) 100%);
        animation:sosGlow .9s linear infinite alternate}
  .near.sos .sosbanner{animation:sosBanner .9s linear infinite alternate}
  @keyframes sosBorder{to{border-color:rgba(255,0,0,1);box-shadow:0 0 0 1px rgba(255,0,0,.35),0 0 26px rgba(255,59,63,.35)}}
  @keyframes sosGlow{from{opacity:.3}to{opacity:1}}
  @keyframes sosBanner{from{background:rgba(255,59,63,.08);border-color:rgba(255,59,63,.35)}to{background:rgba(255,59,63,.18);border-color:rgba(255,59,63,.8)}}
  .nearhd{display:flex;align-items:center;gap:12px}
  .warnbadge{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:rgba(245,158,11,.16);color:${LOCO.warn}}
  .warnbadge.red{background:rgba(239,68,68,.16);color:#FF6B6B}
  .lamps{margin-left:auto;display:flex;gap:18px}
  .lamp{width:58px;height:58px;border-radius:50%;display:grid;place-items:center;font-size:8px;letter-spacing:1px;
        font-weight:800;text-transform:uppercase;border:3px solid rgba(255,255,255,.10)}
  .lamp.y{background:#3A3010;color:#6B5C16}
  .lamp.r{background:#4A1A1A;color:#7A3030}
  .lamp.y.on{background:#FFD600;color:#3A2E00;box-shadow:0 0 26px rgba(255,214,0,.45)}
  .lamp.r.on{background:#E53935;color:#2A0606;box-shadow:0 0 26px rgba(229,57,53,.5)}
  .jname{display:flex;align-items:center;gap:9px;font-size:25px;font-weight:700;letter-spacing:-.4px;line-height:1.1}
  .jname svg{color:${LOCO.warn};flex:none}
  .divider{height:1px;background:rgba(255,255,255,.10)}
  .metrics{display:flex;align-items:center;gap:26px;margin-top:auto}
  .metric b{display:block;font-size:26px;font-weight:700;letter-spacing:-.6px}
  .metric span{display:block;font-size:10px;letter-spacing:1.2px;color:${LOCO.muted};margin-top:3px;text-transform:uppercase}
  .vline{width:1px;align-self:stretch;background:rgba(255,255,255,.12);margin:2px 0}
  .sosbanner{border-radius:12px;background:rgba(255,59,63,.13);border:1px solid rgba(255,59,63,.55);padding:12px 14px}
  .sosbanner .r1{display:flex;align-items:center;gap:10px}
  .soscircle{width:34px;height:34px;border-radius:50%;background:${LOCO.sos};display:grid;place-items:center;font-size:10px;font-weight:900;letter-spacing:.5px}
  .sosbanner .tx{font-size:19px;font-weight:800;color:#FF7377;letter-spacing:-.2px}
  .sosbanner .r2{display:flex;gap:24px;margin-top:9px;padding-left:44px}
  .sosbanner .r2 b{font-size:15px;font-weight:800}
  .sosbanner .r2 span{font-size:9px;letter-spacing:1.1px;color:#FFB3B5;display:block}
  .panel{flex:none;background:rgba(26,39,68,.55);border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:14px}
  .panelhd{display:flex;align-items:baseline;gap:8px;margin-bottom:4px}
  .panelhd b{font-size:15px;font-weight:800;letter-spacing:.7px}
  .panelhd span{font-size:10px;color:${LOCO.muted}}
  .list{display:flex;flex-direction:column;gap:7px;margin-top:8px}
  .row{display:flex;align-items:center;gap:10px;border-radius:12px;padding:9px 11px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.07)}
  .row.danger{background:rgba(239,68,68,.13);border-color:rgba(239,68,68,.4)}
  .row.warning{background:rgba(250,204,21,.11);border-color:rgba(250,204,21,.34)}
  .row .nm{font-size:14.5px;font-weight:800;letter-spacing:-.1px}
  .row .mt{display:flex;gap:7px;align-items:center;margin-top:3px;font-size:10px;color:${LOCO.muted};letter-spacing:.2px}
  .badge{font-size:8.5px;font-weight:900;letter-spacing:.9px;padding:3px 7px;border-radius:5px;text-transform:uppercase}
  .badge.d{background:${LOCO.danger};color:#fff}
  .badge.w{background:${LOCO.yellow};color:#2C2503}
  .badge.n{background:rgba(255,255,255,.10);color:#B9C6D8}
  .row .dist{margin-left:auto;font-size:15px;font-weight:800;white-space:nowrap}
  .row .eta{font-size:9.5px;color:${LOCO.muted};text-align:right;white-space:nowrap}
  .segbar{display:flex;gap:0;border-radius:9px;background:rgba(255,255,255,.07);padding:3px}
  .segbar div{font-size:10.5px;font-weight:700;padding:5px 13px;border-radius:7px;color:#9FB0C6}
  .segbar .on{background:${LOCO.accent};color:#06210F}
  .cam{position:relative;border-radius:16px;background:#0A1420;border:1px solid rgba(255,255,255,.10);
       display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;color:rgba(143,163,191,.75)}
  .cam .caps{font-size:12px;font-weight:500;letter-spacing:2px;text-align:center;line-height:1.7}
  .evid{border-radius:16px;background:#0A1420;border:1px solid rgba(255,255,255,.10);display:grid;place-items:center;color:#6B7A90}
  .evid div{text-align:center;font-size:12px;font-weight:600;letter-spacing:2.4px;line-height:1.8}
  .stats{display:grid;grid-template-columns:1fr auto;gap:0;font-size:11.5px}
  .stats div:nth-child(odd){color:${LOCO.muted};padding:6px 0;border-bottom:1px solid rgba(255,255,255,.06)}
  .stats div:nth-child(even){font-weight:700;text-align:right;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.06);font-family:${MONO}}
  .strip{display:flex;gap:9px}
  .strip .c{flex:1;background:rgba(26,39,68,.7);border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:9px 11px}
  .strip .c b{display:block;font-size:12.5px;font-weight:700}
  .strip .c span{display:block;font-size:10.5px;color:${LOCO.muted};margin-top:3px}
</style></head><body>
<div class="top">
  <div class="brand">KAI</div>
  <div><div class="ttl">Commuter Line Bandung Raya</div><div class="sub">Dashboard Monitoring</div></div>
  <div class="date">Sabtu, 28 Februari</div>
  <div class="sp"></div>
  <div><div class="clock">14.32.07</div></div>
  <div><div class="mins">0 menit</div></div>
  <div class="online"><span style="width:7px;height:7px;border-radius:50%;background:currentColor"></span>Online</div>
  <div class="ico">${svg(IC.bell, 15)}</div>
  <div class="ico">${svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', 15)}</div>
  <div class="prof"><div class="av">SS</div><div><div class="pn">Siska Sari</div><div class="pr">NRP 1123</div></div><div class="out">${svg(IC.out, 14)}</div></div>
</div>
${inner}</body></html>`;

const locoRow = (name, badge, dist, eta, tone) => `
  <div class="row ${tone}">
    <div style="min-width:0">
      <div class="nm">${name}</div>
      <div class="mt">${badge ? `<span class="badge ${tone === 'danger' ? 'd' : tone === 'warning' ? 'w' : 'n'}">${badge}</span>` : ''}
        <span>${dist}</span><span>·</span><span>${eta}</span></div>
    </div>
  </div>`;

const locoScreens = [
  {
    file: 'screen-1',
    html: locoShell(`<main>
  <div class="col" style="flex:7">
    <div class="near">
      <div class="nearhd">
        <div class="warnbadge">${svg(IC.warn, 21)}</div>
        <div class="lamps"><div class="lamp y on">Kuning</div><div class="lamp r">Merah</div></div>
      </div>
      <div class="jname">${svg(IC.pin, 22)}JPL 180 Kiaracondong</div>
      <div class="divider"></div>
      <div class="metrics">
        <div class="metric"><b>&lt; 4.00 KM</b><span>Jarak</span></div>
        <div class="vline"></div>
        <div class="metric"><b>3 Menit</b><span>ETA</span></div>
      </div>
    </div>
  </div>
  <div class="col" style="flex:3">
    <div class="panel" style="flex:1;display:flex;flex-direction:column">
      <div class="panelhd"><b>NEXT JPL</b></div>
      <div style="font-size:10px;color:${LOCO.muted};margin-top:2px">Gulir ke bawah untuk JPL berikutnya</div>
      <div class="list">
        ${locoRow('JPL 184 Cicalengka', 'Bahaya', '&lt; 8.25 KM', '19 Menit', 'danger')}
        ${locoRow('JPL 188 Haurpugur', 'Sensor bermasalah', '14.75 KM', '27 Menit', 'warning')}
        ${locoRow('JPL 192 Nagreg', 'Sensor bermasalah', '21.25 KM', '36 Menit', 'warning')}
        ${locoRow('JPL 197 Lebakjero', '', '29.50 KM', '48 Menit', 'warning')}
        ${locoRow('JPL 201 Leles', 'Aman', '38.00 KM', '1 Jam 1 Menit', '')}
        ${locoRow('JPL 205 Cibatu', 'Menunggu data', '45.50 KM', '1 Jam 14 Menit', '')}
      </div>
    </div>
  </div>
</main>`),
  },
  {
    file: 'screen-2',
    html: locoShell(`<main>
  <div class="col" style="flex:7">
    <div class="near sos">
      <div class="sosbanner">
        <div class="r1"><div class="soscircle">SOS</div><div class="tx">Sinyal SOS dari JPL 180 Kiaracondong</div></div>
        <div class="r2">
          <div><span>JARAK</span><b>&lt; 4.00 KM</b></div>
          <div><span>ETA</span><b>3 menit</b></div>
        </div>
      </div>
      <div class="nearhd">
        <div class="warnbadge red">${svg(IC.warn, 21)}</div>
        <div class="lamps"><div class="lamp y">Kuning</div><div class="lamp r on">Merah</div></div>
      </div>
      <div class="jname" style="font-size:23px">${svg(IC.pin, 21)}JPL 180 Kiaracondong</div>
      <div class="divider"></div>
      <div class="metrics">
        <div class="metric"><b>&lt; 4.00 KM</b><span>Jarak</span></div>
        <div class="vline"></div>
        <div class="metric"><b>3 Menit</b><span>ETA</span></div>
      </div>
    </div>
  </div>
  <div class="col" style="flex:3">
    <div class="panel" style="flex:1;display:flex;flex-direction:column">
      <div class="panelhd"><b>NEXT JPL</b></div>
      <div style="font-size:10px;color:${LOCO.muted};margin-top:2px">Gulir ke bawah untuk JPL berikutnya</div>
      <div class="list">
        ${locoRow('JPL 184 Cicalengka', 'Bahaya', '&lt; 8.25 KM', '19 Menit', 'danger')}
        ${locoRow('JPL 188 Haurpugur', 'Sensor bermasalah', '14.75 KM', '27 Menit', 'warning')}
        ${locoRow('JPL 192 Nagreg', 'Sensor bermasalah', '21.25 KM', '36 Menit', 'warning')}
        ${locoRow('JPL 197 Lebakjero', '', '29.50 KM', '48 Menit', 'warning')}
        ${locoRow('JPL 201 Leles', 'SOS aktif', '38.00 KM', '1 Jam 1 Menit', 'danger')}
        ${locoRow('JPL 205 Cibatu', 'Menunggu data', '45.50 KM', '1 Jam 14 Menit', '')}
      </div>
    </div>
  </div>
</main>`),
  },
  {
    file: 'screen-3',
    html: locoShell(`<main style="flex-direction:column;gap:11px">
  <div style="flex:1;display:flex;gap:12px;min-height:0">
    <div class="col" style="flex:3;gap:10px">
      <div class="cam" style="flex:1.45">
        ${svg(IC.camera, 40)}
        <div class="caps">PERANGKAT BELUM<br>TERINSTALL</div>
      </div>
      <div class="evid" style="flex:1">
        <div>TIDAK ADA<br>BUKTI</div>
      </div>
    </div>
    <div class="col" style="flex:4.4">
      <div class="near" style="gap:12px;border-color:rgba(255,255,255,.10);background:radial-gradient(115% 130% at 18% 4%,rgba(34,197,94,.12),rgba(17,24,39,.92) 62%),#111827">
        <div class="nearhd">
          <div class="warnbadge" style="background:rgba(34,197,94,.14);color:${LOCO.accent}">${svg(IC.pin, 21)}</div>
          <div class="lamps" style="gap:14px"><div class="lamp y" style="width:44px;height:44px;border-width:2px">Kuning</div><div class="lamp r" style="width:44px;height:44px;border-width:2px">Merah</div></div>
        </div>
        <div class="jname" style="font-size:27px">JPL 180 Kiaracondong</div>
        <div class="divider"></div>
        <div class="metrics">
          <div class="metric"><b>&lt; 4.00 KM</b><span>Jarak</span></div>
          <div class="vline"></div>
          <div class="metric"><b>3 Menit</b><span>ETA</span></div>
        </div>
      </div>
    </div>
    <div class="col" style="flex:2.3">
      <div class="panel" style="flex:1">
        <div class="panelhd"><b>PANEL PERINGATAN</b></div>
        <div class="stats" style="margin-top:8px">
          <div>Density</div><div>&mdash;</div>
          <div>Speed</div><div>&mdash;</div>
          <div>Train</div><div>&mdash;</div>
          <div>Dist</div><div style="color:#fff">&lt; 4.00 KM</div>
          <div>Crowd</div><div>&mdash;</div>
          <div>Action</div><div>&mdash;</div>
          <div>Objects</div><div>&mdash;</div>
          <div>Siren On</div><div>&mdash;</div>
          <div>Gate Open</div><div>&mdash;</div>
          <div>JPL Healthy</div><div>&mdash;</div>
        </div>
      </div>
    </div>
  </div>
  <div class="strip">
    <div class="c"><b>Cimekar (STATION)</b><span>&lt; 10.75 KM</span></div>
    <div class="c"><b>JPL 210 Rancaekek</b><span>18.50 KM</span></div>
    <div class="c"><b>Rancaekek (STATION)</b><span>22.25 KM</span></div>
  </div>
</main>`),
  },
];

/* =========================================================================
   JPLMonitor — id.kai.jpl, dark, fixed landscape tablet
   ========================================================================= */
const JPL = {
  bg: '#0D1117', surface: '#161B22', card: '#1C2128', accent: '#22C55E',
  neon: '#00FF41', muted: '#8B949E', warn: '#F59E0B', danger: '#EF4444', rail: '#FF4500',
};

const jplShell = (inner) => `<!doctype html><html><head><meta charset="utf-8"><style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{width:1024px;height:672px;overflow:hidden;position:relative;background:${JPL.bg};color:#fff;font-family:${FONT};-webkit-font-smoothing:antialiased}
  .map{position:absolute;inset:0;background:
      radial-gradient(60% 55% at 62% 46%,#16202B 0%,#0E141C 60%,#0B1016 100%);overflow:hidden}
  .map .g{position:absolute;inset:0;opacity:.35;
      background-image:linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px);
      background-size:64px 64px}
  .ring{position:absolute;border-radius:50%;left:50%;top:52%;transform:translate(-50%,-50%)}
  .rail{position:absolute;left:-6%;top:52%;width:112%;height:6px;background:${JPL.rail};transform:rotate(-7deg);
      box-shadow:0 0 18px rgba(255,69,0,.55),0 0 4px rgba(255,69,0,.9)}
  .rail2{position:absolute;left:47%;top:-10%;width:5px;height:130%;background:rgba(255,255,255,.07);transform:rotate(23deg)}
  .mk{position:absolute;display:flex;align-items:center;gap:7px;transform:translate(-50%,-50%)}
  .mk .pin{width:13px;height:13px;border-radius:50%;background:${JPL.accent};border:2.5px solid #0B1016}
  .mk.jpl .pin{background:#3B82F6}
  .mk .lb{background:rgba(13,17,23,.9);border:1px solid rgba(255,255,255,.14);border-radius:7px;padding:4px 8px;font-size:10.5px;font-weight:600;white-space:nowrap}
  .mk.st .pin{width:9px;height:9px;border-radius:50%;background:#fff;border:2px solid ${JPL.accent}}
  .mk.st .lb{background:rgba(255,255,255,.94);color:#0D1117;font-weight:700;font-size:10px}
  .train{position:absolute;transform:translate(-50%,-50%);color:#FBC02D;filter:drop-shadow(0 0 6px rgba(0,0,0,.7))}
  .rt{position:absolute;left:50%;top:52%;width:38px;height:22px;margin:-11px 0 0 -19px;z-index:2;border-radius:6px;
      background:#FBC02D;border:2px solid #0B1016;color:#0B1016;display:grid;place-items:center;
      box-shadow:0 2px 8px rgba(0,0,0,.6);animation:rideDown 7s linear infinite}
  .rt.up{background:#3B82F6;color:#fff;animation-name:rideUp;animation-delay:-3.5s}
  .rt.up svg{transform:scaleX(-1)}
  @keyframes rideDown{from{transform:translate(-560px,68.8px) rotate(-7deg)}to{transform:translate(560px,-68.8px) rotate(-7deg)}}
  @keyframes rideUp{from{transform:translate(560px,-68.8px) rotate(-7deg)}to{transform:translate(-560px,68.8px) rotate(-7deg)}}
  .top{position:absolute;left:0;right:0;top:0;height:70px;display:flex;align-items:center;gap:14px;
      padding:0 16px;background:rgba(13,17,23,.86);border-bottom:1px solid rgba(255,255,255,.10);
      backdrop-filter:blur(8px);z-index:4}
  .kai{width:38px;height:38px;border-radius:50%;background:${JPL.accent};color:#07130A;display:grid;place-items:center;font-size:10px;font-weight:900}
  .tt{font-size:14.5px;font-weight:700}.ts{font-size:10.5px;color:${JPL.muted};margin-top:2px;letter-spacing:.2px}
  .ctr{position:absolute;left:50%;top:14px;transform:translateX(-50%);text-align:center}
  .date{font-size:10px;color:${JPL.muted};letter-spacing:.3px}
  .clock{font-family:${MONO};font-size:24px;font-weight:700;letter-spacing:2.5px;color:${JPL.neon};line-height:1.15}
  .rgt{margin-left:auto;display:flex;align-items:center;gap:12px}
  .rstat{display:flex;align-items:center;gap:6px;font-size:10.5px;color:${JPL.muted}}
  .dot{width:8px;height:8px;border-radius:50%;display:inline-block}
  .ico{width:30px;height:30px;border-radius:8px;display:grid;place-items:center;color:#B6C2CF}
  .who{display:flex;align-items:center;gap:8px}
  .av{width:34px;height:34px;border-radius:50%;background:${JPL.accent};color:#07130A;display:grid;place-items:center;font-weight:800;font-size:13px}
  .wn{font-size:12px;font-weight:600}.wr{font-size:9.5px;color:${JPL.accent}}
  .ctrl{position:absolute;left:50%;top:78px;transform:translateX(-50%);display:flex;align-items:center;gap:8px;
      background:rgba(16,26,46,.9);border:1px solid rgba(255,255,255,.22);border-radius:999px;padding:7px 14px 7px 8px;z-index:4}
  .ctrl .ib{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;color:#B9C6D8}
  .ctrl .sep{width:1px;height:18px;background:rgba(255,255,255,.2);margin:0 2px}
  .ctrl .ok{display:flex;align-items:center;gap:6px;font-size:11px;font-weight:600;color:${JPL.accent}}
  .panel{position:absolute;z-index:3;width:288px;background:rgba(10,16,32,.84);border:1px solid rgba(255,255,255,.22);
      border-radius:18px;padding:12px;backdrop-filter:blur(6px)}
  .panel.hulu{left:16px;top:140px}
  .panel.hilir{right:16px;top:140px}
  .ph{display:flex;align-items:center;gap:8px;padding:0 3px 8px}
  .ph b{font-size:10.5px;font-weight:800;letter-spacing:1.3px}
  .ph .pen{margin-left:auto;width:20px;height:20px;border-radius:5px;background:rgba(255,255,255,.10);display:grid;place-items:center;color:#C6D2DF}
  .sc{background:linear-gradient(150deg,rgba(59,130,246,.22),rgba(6,182,212,.12));border:1px solid rgba(255,255,255,.12);
      border-radius:11px;padding:8px 10px;margin-bottom:6px}
  .sc .r1{display:flex;align-items:center;gap:7px}
  .sc .code{font-size:12.5px;font-weight:800;letter-spacing:.3px}
  .sc .nm{font-size:8.5px;color:${JPL.muted};margin-top:2px}
  .sc .cols{display:flex;gap:16px;margin-top:6px}
  .sc .cols span{display:block;font-size:7.5px;letter-spacing:.8px;color:#5D6B7A}
  .sc .cols b{font-family:${MONO};font-size:12px;font-weight:700}
  .sc .fr{font-size:7.5px;color:#5D6B7A;margin-top:5px}
  .sc.amb{background:linear-gradient(150deg,rgba(234,179,8,.5),rgba(245,155,11,.38));border-color:rgba(255,255,255,.18)}
  .sc.amb .nm,.sc.amb .cols span,.sc.amb .fr{color:rgba(255,255,255,.8)}
  .empty{text-align:center;font-size:10.5px;color:${JPL.muted};padding:18px 0 14px}
  .zoom{position:absolute;left:50%;bottom:20px;transform:translateX(-50%);display:flex;align-items:center;
      background:rgba(26,26,46,.86);border:1px solid rgba(255,255,255,.2);border-radius:10px;overflow:hidden;z-index:4}
  .zoom div{width:42px;height:38px;display:grid;place-items:center;color:#DCE5EF;font-size:15px}
  .zoom i{width:1px;height:20px;background:rgba(255,255,255,.16)}
  .tint{position:absolute;inset:0;background:rgba(239,68,68,.34);z-index:2}
  .alarm{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:6;
      display:flex;align-items:center;gap:10px;background:${JPL.danger};color:#fff;border-radius:8px;
      padding:13px 24px;font-size:20px;font-weight:800;box-shadow:0 12px 40px rgba(239,68,68,.35)}
  .sosbtn{position:absolute;left:50%;bottom:86px;transform:translateX(-50%);z-index:6;width:184px;height:104px;
      border-radius:16px;background:${JPL.danger};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;
      font-size:13.5px;font-weight:700;box-shadow:0 16px 42px rgba(239,68,68,.4)}
  .svc{position:absolute;right:16px;bottom:20px;z-index:5;background:rgba(10,16,32,.9);border:1px solid rgba(255,255,255,.22);
      border-radius:14px;padding:10px 12px;width:186px}
  .svc .h{font-size:9.5px;letter-spacing:1px;color:${JPL.muted};font-weight:700;margin-bottom:7px}
  .svc .r{display:flex;justify-content:space-between;font-size:11px;padding:4px 0}
  .svc .r b{color:${JPL.neon};font-weight:600}
  .scrim{position:absolute;inset:0;background:rgba(0,0,0,.72);z-index:8}
  .dlg{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:78%;height:88%;z-index:9;
      background:${JPL.bg};border:1px solid rgba(255,255,255,.10);border-radius:16px;display:flex;flex-direction:column;overflow:hidden}
  .dh{height:52px;flex:none;display:flex;align-items:center;gap:10px;padding:0 16px;background:rgba(15,30,53,.85);border-bottom:1px solid rgba(255,255,255,.10)}
  .dh b{font-size:14.5px;font-weight:600;color:#E2E8F0}
  .dh .cnt{font-size:10px;font-weight:700;color:${JPL.accent};background:rgba(34,197,94,.15);border-radius:9px;padding:3px 8px}
  .dh .sp{margin-left:auto;display:flex;gap:8px;color:#B6C2CF}
  .filt{flex:none;display:flex;align-items:center;gap:8px;background:${JPL.surface};padding:9px 14px;border-bottom:1px solid rgba(255,255,255,.16)}
  .fchip{display:flex;align-items:center;gap:6px;border:1px solid rgba(255,255,255,.22);border-radius:6px;background:${JPL.card};
      padding:5px 9px;font-size:10.5px;color:#D6DFE8}
  .fchip b{color:${JPL.muted};font-weight:500}
  .filt .rf{margin-left:auto;color:${JPL.muted};font-size:10.5px;display:flex;align-items:center;gap:5px}
  .nlist{flex:1;overflow:hidden;padding:12px 14px;display:flex;flex-direction:column;gap:8px}
  .nitem{background:${JPL.card};border-radius:8px;padding:10px 12px;border-left:3px solid ${JPL.danger}}
  .nitem .l1{display:flex;align-items:center;gap:7px;font-size:12px;font-weight:600}
  .nitem .lvl{font-size:9px;font-weight:800;color:#fff;border-radius:4px;padding:2px 6px;letter-spacing:.3px}
  .nitem .l2{display:flex;align-items:center;gap:8px;margin-top:4px;font-size:10px;color:${JPL.muted}}
  .nitem .l2 em{margin-left:auto;font-style:normal;font-size:9.5px}
  .pg{flex:none;height:38px;display:flex;align-items:center;gap:10px;padding:0 14px;background:${JPL.surface};
      border-top:1px solid rgba(255,255,255,.10);font-size:10px;color:${JPL.muted}}
</style></head><body>${inner}</body></html>`;

const TRAIN = '<path d="M5 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="M3 11h18M7 20l1.5-4M17 20l-1.5-4"/><circle cx="8" cy="14" r="1" fill="currentColor"/><circle cx="16" cy="14" r="1" fill="currentColor"/>';
const jplMap = (extra = '', moving = false) => `
<div class="map">
  <div class="g"></div>
  <div class="ring" style="width:300px;height:300px;border:1px solid rgba(34,197,94,.5);background:rgba(34,197,94,.07)"></div>
  <div class="ring" style="width:190px;height:190px;border:1px solid rgba(249,115,22,.55);background:rgba(249,115,22,.06)"></div>
  <div class="ring" style="width:96px;height:96px;border:1px solid rgba(239,68,68,.6);background:rgba(239,68,68,.07)"></div>
  <div class="rail2"></div>
  <div class="rail"></div>
  <div class="mk jpl" style="left:50%;top:52%"><div class="pin"></div><div class="lb">JPL 180 Kiaracondong</div></div>
  <div class="mk st" style="left:27%;top:43%"><div class="pin"></div><div class="lb">Cikudapateuh</div></div>
  <div class="mk st" style="left:73%;top:34%"><div class="pin"></div><div class="lb">Kiaracondong</div></div>
  <div class="mk st" style="left:78%;top:68%"><div class="pin"></div><div class="lb">Gedebage</div></div>
  ${moving
    ? `<div class="rt">${svg(TRAIN, 16, 2)}</div><div class="rt up">${svg(TRAIN, 16, 2)}</div>`
    : `<div class="train" style="left:36%;top:46%">${svg('<path d="M4 20 20 12 4 4v6l9 2-9 2Z" fill="currentColor" stroke="none"/>', 16)}</div>
  <div class="train" style="left:64%;top:58%;color:#3B82F6">${svg('<path d="M4 20 20 12 4 4v6l9 2-9 2Z" fill="currentColor" stroke="none"/>', 16)}</div>`}
</div>${extra}`;

const jplTop = (bullet = '#22C55E') => `
<div class="top">
  <div class="kai">KAI</div>
  <div><div class="tt">JPL 180 Kiaracondong</div><div class="ts">JPL Monitor &bull; JPL</div></div>
  <div class="ctr"><div class="date">Kamis, 10 Desember 2026</div><div class="clock">20:41:07</div></div>
  <div class="rgt">
    <div class="rstat">${svg(IC.router, 16)}<span class="dot" style="background:${bullet}"></span></div>
    <div class="ico">${svg('<path d="M4 5h16v14H4Z"/><path d="M8 9h8M8 13h5"/>', 15)}</div>
    <div class="who"><div class="av">P</div><div><div class="wn">Petugas Malam</div><div class="wr">Operator</div></div><div style="color:#EF4444">${svg(IC.out, 15)}</div></div>
  </div>
</div>`;

const jplCtrl = () => `
<div class="ctrl">
  <div class="ib">${svg(IC.camera, 15)}</div>
  <div class="ib">${svg(IC.bell, 15)}</div>
  <div class="sep"></div>
  <div class="ok"><span class="dot" style="background:currentColor"></span>Terhubung</div>
</div>`;

const jplSchedule = (side) => `
<div class="panel ${side}">
  <div class="ph"><b>${side === 'hulu' ? 'DARI ARAH HULU' : 'DARI ARAH HILIR'}</b><div class="pen">${svg('<path d="m4 20 4-1 10-10-3-3L5 16Z"/><path d="m13 6 3 3"/>', 11)}</div></div>
  ${side === 'hulu'
    ? `<div class="sc"><div class="r1"><span class="code">KA 354</span></div><div class="nm">Commuter Bandung</div>
        <div class="cols"><div><span>JADWAL</span><b>20:44</b></div><div><span>ETA</span><b>3 mnt</b></div></div>
        <div class="fr">12 mnt &middot; 2.4km &nbsp;&middot;&nbsp; Last Update: 20.41.02</div></div>
       <div class="sc"><div class="r1"><span class="code">CMH-BDG</span></div><div class="nm">Commuter Bandung Raya</div>
        <div class="cols"><div><span>JADWAL</span><b>20:51</b></div><div><span>ETA</span><b>10 mnt</b></div></div>
        <div class="fr">24 mnt &middot; 9.8km &nbsp;&middot;&nbsp; Last Update: 20.41.04</div></div>
       <div class="sc amb"><div class="r1"><span class="code">KA 100</span></div><div class="nm">Kereta Tidak Terjadwal</div>
        <div class="cols"><div><span>ETA</span><b>18 mnt</b></div></div>
        <div class="fr">Last Update: 20.40.57</div></div>`
    : `<div class="sc"><div class="r1"><span class="code">KA 161</span></div><div class="nm">Argo Parahyangan</div>
        <div class="cols"><div><span>JADWAL</span><b>20:47</b></div><div><span>ETA</span><b>6 mnt</b></div></div>
        <div class="fr">15 mnt &middot; 5.1km &nbsp;&middot;&nbsp; Last Update: 20.41.01</div></div>
       <div class="empty">Tidak ada jadwal</div>`}
</div>`;

const jplScreens = [
  {
    file: 'screen-1',
    html: jplShell(`${jplMap('', true)}${jplTop()}${jplCtrl()}${jplSchedule('hulu')}${jplSchedule('hilir')}
      <div class="zoom"><div>&minus;</div><i></i><div>${svg('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>', 14)}</div><i></i><div>+</div></div>`),
  },
  {
    file: 'screen-2',
    html: jplShell(`${jplMap('<div class="tint"></div>')}${jplTop(JPL.danger)}${jplCtrl()}
      <div class="alarm">${svg(IC.warn, 21)}Train entering alarm area</div>
      <div class="sosbtn">${svg(IC.check, 34, 2.2)}Turn Off Sirine</div>
      <div class="svc"><div class="h">STATUS LAYANAN</div>
        <div class="r">OCC<b>Terhubung</b></div><div class="r">DCU<b>Terhubung</b></div><div class="r">Kamera<b>Terhubung</b></div></div>`),
  },
  {
    file: 'screen-3',
    html: jplShell(`${jplMap('<div class="scrim"></div>')}
      <div class="dlg">
        <div class="dh"><b>Riwayat Notifikasi</b><span class="cnt">24</span>
          <div class="sp"><span>${svg('<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/>', 15)}</span><span>${svg(IC.close, 15)}</span></div></div>
        <div class="filt">
          <div class="fchip"><b>Dari:</b>&ndash;</div><div class="fchip"><b>Sampai:</b>&ndash;</div>
          <div class="fchip"><b>Level:</b>Semua &#9662;</div>
          <div class="rf">${svg('<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/>', 12)}Reset filter</div>
        </div>
        <div class="nlist">
          ${[
            ['KA 354', 'CRITICAL', '#EF4444', 'Objek 2 &middot; Crowd: CRITICAL &middot; 0.42 km &middot; 18.5 km/h', '10/12/2026, 20:38'],
            ['CMH-BDG', 'HIGH', '#F97316', 'Objek 1 &middot; Crowd: HIGH &middot; 0.86 km &middot; 22.0 km/h', '10/12/2026, 20:31'],
            ['KA 161', 'MODERATE', '#FACC15', 'Objek 1 &middot; Crowd: MODERATE &middot; 1.20 km &middot; 15.4 km/h', '10/12/2026, 20:24'],
            ['KA 100', 'LOW', '#3B82F6', 'Objek 0 &middot; Crowd: LOW &middot; 2.05 km &middot; 9.8 km/h', '10/12/2026, 20:17'],
            ['KA 354', 'SAFE', '#22C55E', 'Objek 0 &middot; Crowd: SAFE &middot; 2.61 km &middot; 6.2 km/h', '10/12/2026, 20:09'],
            ['CMH-BDG', 'CAMERA_OFF', '#6B7280', 'Objek 0 &middot; Crowd: CAMERA_OFF &middot; 3.14 km &middot; 0.0 km/h', '10/12/2026, 20:02'],
          ].map(([code, lvl, color, meta, time]) => `
            <div class="nitem" style="border-left-color:${color}">
              <div class="l1"><span class="dot" style="background:${color}"></span>${code}
                <span class="lvl" style="background:${color};color:${lvl === 'MODERATE' || lvl === 'SAFE' ? '#0D1117' : '#fff'}">${lvl}</span></div>
              <div class="l2">${meta}<em>${time}</em></div>
            </div>`).join('')}
        </div>
        <div class="pg"><span>Menampilkan 1&ndash;6 dari 24</span><span style="margin-left:auto">&lt;</span>
          <span>Hal <span style="display:inline-block;width:34px;border:1px solid rgba(255,255,255,.2);border-radius:4px;text-align:center;color:#DCE5EF">1</span> / 4</span>
          <span>&gt;</span></div>
      </div>`),
  },
];

/* =========================================================================
   xora-pis — id.agora.xora_pis, light, landscape driver tablet
   ========================================================================= */
const PIS = {
  bg: '#F5F7F8', card: '#FFFFFF', primary: '#0D5C63', primaryLight: '#1A8A94',
  ink: '#0F1923', sec: '#4A5568', border: '#CBD5E0', soft: '#E2E8F0',
  sos: '#E53E3E', ok: '#38A169', warn: '#D69E2E',
};

const pisShell = (content, active) => `<!doctype html><html><head><meta charset="utf-8"><style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{width:1024px;height:672px;overflow:hidden;display:flex;background:${PIS.bg};
       color:${PIS.ink};font-family:${FONT};-webkit-font-smoothing:antialiased}
  aside{width:88px;flex:none;background:${PIS.card};border-right:1px solid ${PIS.soft};display:flex;flex-direction:column;align-items:center;padding:10px 0}
  .nav{width:70px;height:58px;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;
       font-size:9.5px;font-weight:600;color:${PIS.sec};margin-bottom:4px}
  .nav.on{background:rgba(13,92,99,.10);color:${PIS.primary}}
  .sos{margin-top:auto;width:70px;height:70px;border-radius:14px;background:${PIS.sos};color:#fff;display:flex;
       flex-direction:column;align-items:center;justify-content:center;gap:5px;font-size:10px;font-weight:800;letter-spacing:.5px}
  .main{flex:1;display:flex;flex-direction:column;min-width:0}
  .topbar{height:50px;flex:none;display:flex;align-items:center;gap:11px;padding:0 16px;background:${PIS.card};border-bottom:1px solid ${PIS.soft}}
  .br{height:26px;padding:0 6px;border-radius:6px;background:${PIS.primary};color:#fff;display:grid;place-items:center;font-size:8px;font-weight:800;letter-spacing:.5px}
  .vdiv{width:1px;height:22px;background:${PIS.soft}}
  .drv{font-size:13px;font-weight:600}
  .veh{font-family:${MONO};font-size:11px;font-weight:600;color:${PIS.sec}}
  .tsp{margin-left:auto;display:flex;align-items:center;gap:13px;font-size:10.5px;color:${PIS.sec}}
  .tsp .it{display:flex;align-items:center;gap:5px}
  .tsp .tm{font-family:${MONO};font-weight:700;font-size:12px;color:${PIS.ink}}
  .theme{width:32px;height:32px;border-radius:9px;border:1px solid ${PIS.soft};display:grid;place-items:center;color:${PIS.sec}}
  .content{flex:1;padding:16px 20px;display:flex;flex-direction:column;gap:12px;min-height:0;overflow:hidden}
  .hrow{display:flex;align-items:flex-start;gap:12px}
  .hrow h1{font-size:22px;font-weight:800;letter-spacing:-.3px}
  .hrow .sub{font-size:11.5px;color:${PIS.sec};margin-top:3px}
  .autocard{margin-left:auto;display:flex;align-items:center;gap:10px;background:${PIS.card};border:1px solid ${PIS.soft};
       border-radius:12px;padding:9px 12px}
  .autocard .ic{width:30px;height:30px;border-radius:8px;background:rgba(13,92,99,.10);color:${PIS.primary};display:grid;place-items:center}
  .autocard b{display:block;font-size:11.5px;font-weight:700}
  .autocard span{display:block;font-size:10px;color:${PIS.sec};margin-top:1px}
  .toggle{width:40px;height:22px;border-radius:999px;background:${PIS.primary};position:relative;flex:none}
  .toggle i{position:absolute;right:2px;top:2px;width:18px;height:18px;border-radius:50%;background:#fff}
  .toggle.off{background:${PIS.border}}
  .toggle.off i{left:2px;right:auto}
  .ctx{display:flex;align-items:center;gap:8px;background:rgba(13,92,99,.09);border:1px solid rgba(13,92,99,.22);
       border-radius:10px;padding:8px 12px;font-size:11.5px;color:${PIS.primary}}
  .ctx b{font-weight:700}
  .ctx .dot{width:6px;height:6px;border-radius:50%;background:${PIS.primary};flex:none}
  .chips{display:flex;gap:8px}
  .chip{border-radius:999px;padding:6px 15px;font-size:12px;font-weight:600;background:${PIS.card};border:1.5px solid ${PIS.border};color:${PIS.ink}}
  .chip.on{background:${PIS.primary};border-color:${PIS.primary};color:#fff}
  .grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;min-height:0}
  .acard{background:${PIS.card};border:1px solid ${PIS.soft};border-radius:16px;padding:16px;display:flex;flex-direction:column;gap:9px}
  .acard .hd{display:flex;align-items:center;gap:9px}
  .acard .ib{width:32px;height:32px;border-radius:9px;background:rgba(13,92,99,.10);color:${PIS.primary};display:grid;place-items:center}
  .acard .ib.w{background:rgba(214,158,46,.15);color:${PIS.warn}}
  .acard .dur{margin-left:auto;font-family:${MONO};font-size:11px;color:${PIS.sec}}
  .acard .cat{font-size:10px;font-weight:600;color:${PIS.primary};background:rgba(13,92,99,.10);border-radius:999px;padding:3px 9px}
  .acard .cat.w{color:${PIS.warn};background:rgba(214,158,46,.14)}
  .acard h3{font-size:16px;font-weight:800;letter-spacing:-.2px}
  .acard p{font-size:11.5px;line-height:1.5;color:${PIS.sec};overflow:hidden;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical}
  .play{margin-top:auto;height:40px;border-radius:10px;background:${PIS.primary};color:#fff;display:flex;align-items:center;
       justify-content:center;gap:7px;font-size:13px;font-weight:800;letter-spacing:.3px}
  /* route header */
  .rstrip{display:flex;align-items:center;gap:10px;background:${PIS.card};border:1px solid ${PIS.soft};border-radius:14px;padding:12px 16px}
  .okchip{display:flex;align-items:center;gap:6px;background:rgba(56,161,105,.12);color:${PIS.ok};border-radius:999px;
       padding:5px 11px;font-size:11px;font-weight:700}
  .buscode{font-family:${MONO};font-size:11px;font-weight:700;color:${PIS.sec}}
  .rstrip .rt{margin-left:auto;display:flex;align-items:center;gap:14px}
  .otot{display:flex;align-items:center;gap:7px;font-size:11px;font-weight:700;color:${PIS.sec};background:${PIS.bg};
       border:1px solid ${PIS.soft};border-radius:10px;padding:6px 10px}
  .endbtn{display:flex;align-items:center;gap:6px;border:1.5px solid ${PIS.sos};color:${PIS.sos};border-radius:10px;
       padding:6px 12px;font-size:12px;font-weight:800}
  /* track */
  .track{display:flex;align-items:flex-start;padding:6px 8px 0;flex:none}
  .stop{width:96px;flex:none;display:flex;flex-direction:column;align-items:center;gap:5px}
  .stop .c{width:17px;height:17px;border-radius:50%;border:2px solid ${PIS.border};background:${PIS.card}}
  .stop.done .c{background:${PIS.primary};border-color:${PIS.primary}}
  .stop.cur .c{width:21px;height:21px;background:${PIS.primary};border-color:${PIS.primary};box-shadow:0 0 0 6px rgba(13,92,99,.14)}
  .stop span{font-size:10.5px;color:${PIS.sec};white-space:nowrap}
  .stop.cur span{color:${PIS.primary};font-weight:700}
  .stop.done span{color:${PIS.ink}}
  .link{flex:1;height:4px;border-radius:2px;background:${PIS.border};margin-top:7px;min-width:26px}
  .link.done{background:${PIS.primary}}
  .twocol{display:grid;grid-template-columns:1fr 1fr;gap:16px;flex:none}
  .scard{border-radius:16px;padding:18px 20px;background:${PIS.card};border:1px solid ${PIS.soft};display:flex;flex-direction:column;gap:7px}
  .scard .lb{font-size:10px;font-weight:800;letter-spacing:.9px;color:${PIS.sec}}
  .scard .nm{font-size:21px;font-weight:800;letter-spacing:-.4px;margin-top:1px}
  .scard .sm{font-size:12px;color:${PIS.sec}}
  .scard.next{background:linear-gradient(135deg,${PIS.primary},${PIS.primaryLight});border-color:transparent;color:#fff}
  .scard.next .lb{color:rgba(255,255,255,.85)}
  .scard.next .sm{color:rgba(255,255,255,.9)}
  .sbtns{display:flex;gap:9px;margin-top:5px}
  .sbtns div{flex:1;height:38px;border-radius:10px;display:flex;align-items:center;justify-content:center;gap:6px;font-size:12px;font-weight:800}
  .sbtns .ghost{border:1.5px solid rgba(255,255,255,.5);color:#fff}
  .sbtns .solid{background:#fff;color:${PIS.primary}}
  .allstops{background:${PIS.card};border:1px solid ${PIS.soft};border-radius:16px;padding:12px 16px;flex:1;min-height:0;display:flex;flex-direction:column}
  .allstops .hd{display:flex;align-items:baseline;gap:8px}
  .allstops .hd b{font-size:13px;font-weight:800;letter-spacing:.4px}
  .allstops .hd span{margin-left:auto;font-family:${MONO};font-size:11px;font-weight:700;color:${PIS.sec}}
  .srow{display:flex;align-items:center;gap:10px;padding:7px 8px;border-bottom:1px solid ${PIS.soft};font-size:13px}
  .srow:last-child{border:0}
  .srow .n{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-size:10px;font-weight:700;
       background:${PIS.bg};border:1px solid ${PIS.border};flex:none}
  .srow.done .n{background:${PIS.primary};border-color:${PIS.primary};color:#fff}
  .srow.cur{background:rgba(13,92,99,.09);border-radius:9px;border-bottom:0}
  .srow.cur .n{background:${PIS.primary};border-color:${PIS.primary};color:#fff}
  .srow.cur b{color:${PIS.primary}}
  .srow .tag{margin-left:auto;font-size:10px;font-weight:700;color:${PIS.primary};display:flex;align-items:center;gap:5px}
  .srow .tm{margin-left:auto;font-family:${MONO};font-size:10px;color:${PIS.sec}}
</style></head><body>
<aside>
  ${[['Beranda', '<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3Z"/>'], ['Announce', IC.volume], ['Rute', IC.route], ['Profil', '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>']]
    .map(([label, d]) => `<div class="nav ${active === label ? 'on' : ''}">${svg(d, 20)}${label}</div>`).join('')}
  <div class="sos">${svg(IC.warn, 22)}SOS</div>
</aside>
<div class="main">
  <div class="topbar">
    <div class="br">XORA</div><div class="vdiv"></div>
    <div class="drv">Budi Santoso</div><div class="vdiv"></div>
    <div class="veh">BUS-A42</div>
    <div class="tsp">
      <div class="it"><span class="dot" style="background:${PIS.ok}"></span>LED</div>
      <div class="it">${svg(IC.wifi, 13)}4G</div>
      <div class="it">${svg(IC.gps, 13)}GPS</div>
      <div class="it">${svg(IC.batt, 13)}87%</div>
      <div class="tm">09:42</div>
      <div class="theme">${svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', 14)}</div>
    </div>
  </div>
  <div class="content">${content}</div>
</div></body></html>`;

const pisScreens = [
  {
    file: 'screen-1',
    html: pisShell(`
  <div class="hrow">
    <div><h1>Pengumuman</h1><div class="sub">2 dari 2 pengumuman</div></div>
    <div class="autocard"><div class="ic">${svg(IC.volume, 15)}</div>
      <div><b>Pengumuman Otomatis</b><span>Putar saat dekat halte</span></div><div class="toggle"><i></i></div></div>
  </div>
  <div class="ctx"><span class="dot"></span><div><b>Halte terakhir:</b> Bundaran HI &nbsp;&nbsp;&nbsp;<span style="color:rgba(13,92,99,.8)">Halte berikutnya: Harmoni</span></div></div>
  <div class="chips"><div class="chip on">Semua</div><div class="chip">Sambutan</div><div class="chip">Darurat</div></div>
  <div class="grid">
    <div class="acard">
      <div class="hd"><div class="ib">${svg(IC.volume, 16)}</div><div class="cat">Sambutan</div><div class="dur">0:18</div></div>
      <h3>Selamat Datang</h3>
      <p>&ldquo;Selamat datang di bus Trans Sarbagita. Bus ini melayani rute ini menuju halte terakhir. Demi kenyamanan bersama, mohon untuk tidak makan, minum, atau membuang sampah di dalam bus. Terima kasih telah menggunakan layanan Trans Sarbagita.&rdquo;</p>
      <div class="play">${svg(IC.volume, 14)}PUTAR</div>
    </div>
    <div class="acard">
      <div class="hd"><div class="ib w">${svg(IC.warn, 16)}</div><div class="cat w">Darurat</div><div class="dur">0:10</div></div>
      <h3>Peringatan Darurat</h3>
      <p>&ldquo;Apabila terjadi keadaan darurat, harap tetap tenang dan ikuti petunjuk dari petugas kami. Pecahkan kaca untuk membuka pintu darurat.&rdquo;</p>
      <div class="play">${svg(IC.volume, 14)}PUTAR</div>
    </div>
  </div>`, 'Announce'),
  },
  {
    file: 'screen-2',
    html: pisShell(`
  <div class="rstrip">
    <div class="okchip"><span class="dot" style="background:currentColor;width:6px;height:6px;border-radius:50%"></span>Koridor 1</div>
    <div class="buscode">B-01</div>
    <div class="rt"><div class="otot">Otomatis<div class="toggle off" style="width:34px;height:19px"><i style="width:15px;height:15px;top:2px"></i></div></div>
      <div class="endbtn">${svg(IC.stop, 13)}Akhiri</div></div>
  </div>
  <div class="track">
    <div class="stop done"><div class="c">${svg(IC.check, 9, 4).replace('stroke="currentColor"', 'stroke="#fff"')}</div><span>Blok M</span></div>
    <div class="link done"></div>
    <div class="stop cur"><div class="c"></div><span>HI</span></div>
    <div class="link"></div>
    <div class="stop"><div class="c"></div><span>Harmoni</span></div>
    <div class="link"></div>
    <div class="stop"><div class="c"></div><span>Kota</span></div>
  </div>
  <div class="twocol">
    <div class="scard">
      <div class="lb">HALTE SEBELUMNYA</div>
      <div class="nm">Terminal Blok M</div>
      <div class="sm">Halte 1 dari 4 &middot; Tiba 09:38</div>
    </div>
    <div class="scard next">
      <div class="lb">HALTE BERIKUTNYA</div>
      <div class="nm">Bundaran HI</div>
      <div class="sm">Estimasi ~4 menit &middot; 1.2 km</div>
      <div class="sbtns"><div class="ghost">Lewati</div><div class="solid">${svg(IC.check, 13, 3)}Tandai Tiba</div></div>
    </div>
  </div>
  <div class="allstops">
    <div class="hd"><b>SEMUA HALTE</b><span>4 STOPS</span></div>
    <div class="srow done"><div class="n">${svg(IC.check, 10, 3.5).replace('stroke="currentColor"', 'stroke="#fff"')}</div><span>Terminal Blok M</span><span class="tm">09:38</span></div>
    <div class="srow cur"><div class="n">2</div><b>Bundaran HI</b><span class="tag"><span class="dot" style="background:currentColor;width:6px;height:6px;border-radius:50%"></span>Sedang menuju</span></div>
    <div class="srow"><div class="n">3</div><span>Harmoni</span></div>
    <div class="srow"><div class="n">4</div><span>Terminal Kota</span></div>
  </div>`, 'Rute'),
  },
];

/* =========================================================================
   XORA Connect — Compose Multiplatform, light, phone
   ========================================================================= */
const XC = {
  bg: '#FFFFFF', surface: '#F8F9FB', alt: '#F3F4F6', line: '#E5E7EB',
  accent: '#0D5C63', tint: '#E3F1F1', ink: '#1A1A2E', mid: '#6B7280',
  muted: '#9CA3AF', warn: '#F5A623', ok: '#27AE60', danger: '#E84040',
};

const BUS = '<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 21v-3M16 21v-3"/><circle cx="8" cy="15" r="1" fill="currentColor"/><circle cx="16" cy="15" r="1" fill="currentColor"/>';
const xcShell = (content, { tabs = false, map = false } = {}) => `<!doctype html><html><head><meta charset="utf-8"><style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{width:390px;height:845px;overflow:hidden;position:relative;background:${XC.bg};color:${XC.ink};
       font-family:${FONT};-webkit-font-smoothing:antialiased;display:flex;flex-direction:column}
  .mapc{position:absolute;inset:0;background:#DEE7F0;overflow:hidden}
  .mapc .water{position:absolute;left:-18%;top:52%;width:80%;height:46%;background:#BDD5E8;border-radius:46% 54% 60% 40%}
  .mapc .park{position:absolute;right:-14%;top:-8%;width:62%;height:38%;background:#B8D4B0;border-radius:40% 60% 55% 45%}
  .mapc .rd{position:absolute;background:#fff;border-radius:4px}
  .mapc .r1{left:-6%;right:-6%;top:34%;height:14px;transform:rotate(-8deg)}
  .mapc .r2{left:-6%;right:-6%;top:62%;height:10px;transform:rotate(5deg)}
  .mapc .r3{top:-8%;bottom:-8%;left:26%;width:11px;transform:rotate(6deg)}
  .mapc .r4{top:-8%;bottom:-8%;left:68%;width:9px;transform:rotate(-11deg)}
  .busmk{position:absolute;width:24px;height:24px;border-radius:50%;border:2.5px solid #fff;box-shadow:0 1px 5px rgba(0,0,0,.3);
         color:#fff;display:grid;place-items:center;transform:translate(-50%,-50%)}
  .busmk.go{left:50%;margin:-12px 0 0 -12px;transform:none;animation:8s linear infinite}
  .go.a{top:34%;animation-name:busA}.go.b{top:62%;animation-name:busB}
  .go.c{left:27.4%;top:50%;animation-name:busC}.go.d{left:69.2%;top:50%;animation-name:busD}
  @keyframes busA{from{transform:translate(-238px,33px)}to{transform:translate(238px,-33px)}}
  @keyframes busB{from{transform:translate(239px,21px)}to{transform:translate(-239px,-21px)}}
  @keyframes busC{from{transform:translate(-49px,-468px)}to{transform:translate(49px,468px)}}
  @keyframes busD{from{transform:translate(-90px,462px)}to{transform:translate(90px,-462px)}}
  .usermk{position:absolute;width:14px;height:14px;border-radius:50%;background:#4285F4;border:3px solid #fff;
         box-shadow:0 0 0 5px rgba(66,133,244,.18)}
  .scrimmap{position:absolute;inset:0;background:rgba(0,0,0,.4)}
  .screen{position:relative;flex:1;display:flex;flex-direction:column;min-height:0;z-index:1}
  .hdr{flex:none;background:#fff;border-bottom:1px solid ${XC.line};padding:14px 20px 13px}
  .hdr h1{font-size:21px;font-weight:700;letter-spacing:-.3px}
  .topcard{position:absolute;left:16px;right:16px;top:14px;background:#fff;border-radius:16px;padding:12px;
       display:flex;align-items:center;gap:11px;box-shadow:0 4px 16px rgba(16,24,40,.12);z-index:3}
  .topcard .ib{width:38px;height:38px;border-radius:10px;background:${XC.tint};color:${XC.accent};display:grid;place-items:center;flex:none}
  .topcard b{display:block;font-size:14px;font-weight:700}
  .topcard span{display:block;font-size:11.5px;color:${XC.mid};margin-top:2px}
  .topcard .ch{margin-left:auto;color:${XC.muted}}
  .conn{position:absolute;left:16px;top:88px;display:flex;align-items:center;gap:6px;background:#fff;
       border-radius:999px;padding:7px 12px;font-size:11.5px;font-weight:600;box-shadow:0 2px 8px rgba(16,24,40,.12);z-index:3}
  .conn .d{width:7px;height:7px;border-radius:50%;background:${XC.ok}}
  .zoomc{position:absolute;right:16px;top:86px;background:#fff;border-radius:12px;box-shadow:0 2px 8px rgba(16,24,40,.14);z-index:3;overflow:hidden}
  .zoomc div{width:42px;height:40px;display:grid;place-items:center;font-size:17px;color:${XC.ink}}
  .zoomc i{display:block;height:1px;background:${XC.line}}
  .fab{position:absolute;right:16px;bottom:74px;width:50px;height:50px;border-radius:50%;background:#fff;
       box-shadow:0 6px 18px rgba(16,24,40,.2);display:grid;place-items:center;color:${XC.accent};z-index:3}
  .sheet{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:20px 20px 0 0;z-index:6;
       padding:8px 16px 0;display:flex;flex-direction:column;min-height:0}
  .handle{width:36px;height:4px;border-radius:2px;background:${XC.line};margin:0 auto 10px}
  .sheethd{display:flex;align-items:flex-start;gap:8px}
  .sheethd h2{font-size:19px;font-weight:700;letter-spacing:-.3px}
  .sheethd .s{font-size:11.5px;color:${XC.mid};margin-top:2px}
  .sheethd .x{margin-left:auto;width:30px;height:30px;border-radius:50%;background:${XC.alt};display:grid;place-items:center;color:${XC.mid}}
  .seg{display:flex;gap:4px;background:${XC.alt};border-radius:12px;padding:3px;margin-top:11px}
  .seg div{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;height:34px;border-radius:9px;
       font-size:12.5px;font-weight:600;color:${XC.mid}}
  .seg .on{background:#fff;color:${XC.accent};box-shadow:0 1px 3px rgba(16,24,40,.1)}
  .search{display:flex;align-items:center;gap:8px;background:${XC.surface};border:1px solid ${XC.line};
       border-radius:12px;height:40px;padding:0 12px;font-size:12.5px;color:${XC.muted};margin-top:10px}
  .rlist{display:flex;flex-direction:column;gap:8px;margin-top:10px;overflow:hidden}
  .rcard{display:flex;align-items:center;gap:11px;background:${XC.surface};border:1px solid ${XC.line};border-radius:12px;padding:11px 12px}
  .rcode{width:42px;height:42px;border-radius:12px;display:grid;place-items:center;color:#fff;font-size:13px;font-weight:800;flex:none}
  .rcard .nm{font-size:13.5px;font-weight:700;line-height:1.25}
  .rcard .mt{display:flex;align-items:center;gap:5px;font-size:11px;color:${XC.mid};margin-top:3px}
  .rcard .mt i{width:5px;height:5px;border-radius:50%;background:${XC.ok};display:inline-block;margin-left:4px}
  .nav{flex:none;height:58px;margin-top:auto;background:#fff;border-top:1px solid ${XC.line};display:flex;align-items:center;
       padding-bottom:6px;z-index:5}
  .nav div{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;font-size:9.5px;color:${XC.muted}}
  .nav div.on{color:${XC.accent};font-weight:700}
  /* explore */
  .body{flex:1;overflow:hidden;display:flex;flex-direction:column;gap:11px;padding:12px 16px 8px}
  .frow{display:flex;align-items:center;gap:9px;background:${XC.surface};border:1px solid ${XC.line};border-radius:10px;padding:8px 11px}
  .frow .ic{color:${XC.muted};flex:none}
  .frow .lb{font-size:9px;color:${XC.muted};font-weight:500;letter-spacing:.3px}
  .frow .vl{font-size:12.5px;font-weight:500;margin-top:1px}
  .swap{width:32px;height:32px;border-radius:50%;background:${XC.alt};border:1px solid ${XC.line};
       display:grid;place-items:center;color:${XC.mid};flex:none}
  .cchips{display:flex;gap:6px;flex-wrap:wrap}
  .cchip{display:flex;align-items:center;gap:5px;height:30px;border-radius:999px;background:${XC.alt};
       padding:0 11px;font-size:11.5px;color:${XC.ink}}
  .cchip.on{background:${XC.accent};color:#fff;font-weight:600}
  .minimap{height:96px;border-radius:12px;position:relative;overflow:hidden;background:#DEE7F0;flex:none}
  .minimap .w{position:absolute;left:-10%;bottom:-30%;width:70%;height:80%;background:#BDD5E8;border-radius:50%}
  .minimap .p{position:absolute;right:-6%;top:-28%;width:52%;height:70%;background:#B8D4B0;border-radius:50%}
  .minimap .r{position:absolute;background:#fff;border-radius:3px}
  .minimap .rl1{left:-4%;right:-4%;top:52%;height:8px;transform:rotate(-6deg)}
  .minimap .rl2{top:-10%;bottom:-10%;left:44%;width:7px}
  .gline{position:absolute;left:18%;right:22%;top:56%;height:4px;background:${XC.accent};border-radius:2px;transform:rotate(-6deg)}
  .badge{position:absolute;right:8px;top:8px;background:${XC.ok};color:#fff;border-radius:999px;padding:4px 9px;font-size:10px;font-weight:600}
  .sortrow{display:flex;align-items:center;font-size:12px;color:${XC.mid}}
  .filterbtn{margin-left:auto;display:flex;align-items:center;gap:5px;background:${XC.alt};border:1px solid ${XC.line};
       border-radius:8px;padding:5px 9px;font-size:11px;font-weight:600;color:${XC.ink}}
  .reslist{display:flex;flex-direction:column;gap:9px;min-height:0}
  .res{background:#fff;border:1px solid ${XC.line};border-radius:14px;padding:11px 12px;display:flex;flex-direction:column;gap:7px}
  .res .r0{display:flex;align-items:baseline;gap:7px}
  .res .dur{font-size:19px;font-weight:800;letter-spacing:-.5px}
  .res .tm{font-size:10.5px;color:${XC.mid}}
  .res .rl{margin-left:auto;font-size:11px;color:${XC.muted}}
  .res .tags{display:flex;gap:5px}
  .res .tag{font-size:9px;font-weight:700;border-radius:999px;padding:3px 7px;background:rgba(39,174,96,.12);color:${XC.ok}}
  .res .tag.alt{background:${XC.tint};color:${XC.accent}}
  .segs{display:flex;align-items:center;gap:5px}
  .segs .walk{width:9px;height:9px;border-radius:50%;background:${XC.alt};border:1px solid ${XC.line}}
  .segs .ln{height:4px;border-radius:2px;background:${XC.line};width:12px}
  .segs .bus{height:16px;border-radius:5px;display:flex;align-items:center;gap:3px;padding:0 6px;color:#fff;font-size:8.5px;font-weight:800}
  .res .meta{display:flex;gap:10px;font-size:10px;color:${XC.mid}}
  .time{display:flex;flex-direction:column;gap:5px;border-top:1px solid ${XC.line};padding-top:7px;margin-top:2px}
  .tl{display:flex;align-items:center;gap:7px;font-size:10.5px;color:${XC.mid}}
  .tl .dt{width:6px;height:6px;border-radius:50%;background:${XC.accent};flex:none}
  .tl b{color:${XC.ink};font-weight:600}
  .tl em{margin-left:auto;font-style:normal;color:${XC.muted};font-size:9.5px}
  .resbtns{display:flex;gap:7px;margin-top:3px}
  .resbtns div{height:32px;border-radius:999px;display:grid;place-items:center;font-size:11.5px;font-weight:700}
  .resbtns .ghost{flex:1;background:${XC.alt};border:1px solid ${XC.line};color:${XC.ink}}
  .resbtns .solid{flex:2;background:${XC.accent};color:#fff}
  .legend{position:absolute;left:16px;bottom:74px;z-index:3;background:#fff;border-radius:12px;
       box-shadow:0 4px 16px rgba(16,24,40,.16);padding:9px 11px;width:196px}
  .legend .h{display:flex;align-items:center;font-size:10.5px;font-weight:800;letter-spacing:.3px}
  .legend .h span{margin-left:auto;color:${XC.muted}}
  .legend .r{display:flex;align-items:center;gap:7px;font-size:10px;color:${XC.ink};margin-top:5px}
  .legend .r i{width:8px;height:8px;border-radius:50%;flex:none}
</style></head><body>
${map ? `<div class="mapc">
  <div class="water"></div><div class="park"></div>
  <div class="rd r1"></div><div class="rd r2"></div><div class="rd r3"></div><div class="rd r4"></div>
  ${(content.markers || '').replace(/<div class="busmk([^"]*)"([^>]*)><\/div>/g, `<div class="busmk$1"$2>${svg(BUS, 13, 2.2)}</div>`)}
</div>` : ''}
<div class="screen">${content.html ?? content}
${tabs ? `<div class="nav">
  ${[['Beranda', '<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3Z"/>'], ['Peta', IC.pin], ['Jelajahi', IC.route], ['Profil', '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>']]
    .map(([l, d]) => `<div class="${content.tab === l ? 'on' : ''}">${svg(d, 19)}${l}</div>`).join('')}
</div>` : ''}
</div></body></html>`;

const xcRouteCard = (code, name, color, stops, buses) => `
  <div class="rcard"><div class="rcode" style="background:${color}">${code}</div>
    <div><div class="nm">${name}</div>
      <div class="mt">${svg(IC.pin, 11)}${stops}<i></i>${buses}</div></div></div>`;

const xcScreens = [
  {
    file: 'screen-1',
    html: xcShell({
      tab: 'Peta',
      markers: `
        <div class="usermk" style="left:47%;top:41%"></div>
        <div class="busmk" style="left:32%;top:30%;background:#FBC02D"></div>
        <div class="busmk" style="left:63%;top:24%;background:#1B6AD9"></div>
        <div class="busmk" style="left:74%;top:46%;background:#FBC02D"></div>
        <div class="busmk" style="left:56%;top:56%;background:#9E9E9E"></div>
        <div class="scrimmap"></div>`,
      html: `
      <div class="topcard"><div class="ib">${svg(IC.route, 19)}</div>
        <div><b>Rute &amp; Halte</b><span>Lihat daftar rute dan halte terdekat</span></div><div class="ch">${svg(IC.chev, 16)}</div></div>
      <div class="conn"><span class="d"></span>Terhubung</div>
      <div class="sheet" style="height:478px">
        <div class="handle"></div>
        <div class="sheethd"><div><h2>Rute &amp; Halte</h2>
          <div class="s">Rute &amp; halte dalam radius 10 km dari lokasi Anda</div></div>
          <div class="x">${svg(IC.close, 14)}</div></div>
        <div class="seg"><div class="on">${svg(IC.route, 14)}Rute</div><div>${svg(IC.pin, 14)}Halte</div></div>
        <div class="search">${svg(IC.search, 14)}Cari rute...</div>
        <div class="rlist">
          ${xcRouteCard('K1', 'Blok M &ndash; Kota', '#E84040', '18 halte', '4 bus aktif')}
          ${xcRouteCard('K2', 'Pulogadung &ndash; HI', '#0E5CAD', '20 halte', '3 bus aktif')}
          ${xcRouteCard('K3', 'Kalideres &ndash; Pasar Baru', '#27AE60', '19 halte', '5 bus aktif')}
          ${xcRouteCard('K4', 'Harmoni &ndash; Pulo Gadung', '#F5A623', '12 halte', '2 bus aktif')}
        </div>
      </div>`,
    }, { tabs: true, map: true }),
  },
  {
    file: 'screen-2',
    html: xcShell({
      tab: 'Jelajahi',
      html: `
      <div class="hdr"><h1>Jelajahi</h1></div>
      <div class="body">
        <div style="display:flex;gap:8px;align-items:stretch">
          <div style="flex:1;display:flex;flex-direction:column;gap:6px">
            <div class="frow"><span class="ic">${svg(IC.pin, 13)}</span><div><div class="lb">Dari</div><div class="vl">Lokasi Saya</div></div></div>
            <div class="frow"><span class="ic" style="color:${XC.danger}">${svg(IC.pin, 13)}</span><div><div class="lb">Ke</div><div class="vl">Harmoni Central Bus</div></div></div>
          </div>
          <div class="swap">${svg(IC.swap, 14)}</div>
        </div>
        <div class="cchips">
          <div class="cchip on">Tercepat</div><div class="cchip">Sedikit Jalan</div><div class="cchip">Tanpa Transit</div>
          <div class="cchip">Aksesibel</div><div class="cchip">Nanti</div>
        </div>
        <div class="minimap">
          <div class="w"></div><div class="p"></div>
          <div class="r rl1"></div><div class="r rl2"></div>
          <div class="gline"></div>
          <div class="badge">3 rute ditemukan</div>
        </div>
        <div class="sortrow">Diurutkan: Tercepat<div class="filterbtn">${svg(IC.filter, 11)}Filter</div></div>
        <div class="reslist">
          <div class="res">
            <div class="r0"><span class="dur">22 mnt</span><span class="tm">08:14 &ndash; 08:36</span><span class="rl">Rute 1</span></div>
            <div class="tags"><span class="tag">Tercepat</span><span class="tag alt">Aksesibel</span></div>
            <div class="segs"><span class="walk"></span><span class="ln"></span>
              <span class="bus" style="background:#E84040">${svg(IC.route, 9)}K1</span><span class="ln"></span><span class="walk"></span></div>
            <div class="meta"><span>10 mnt jalan</span><span>1 transit</span></div>
            <div class="time">
              <div class="tl"><span class="dt" style="background:${XC.muted}"></span>Jalan 3 mnt</div>
              <div class="tl"><span class="dt" style="background:#E84040"></span><b>K1 &ndash; Blok M &ndash; Kota</b><em>ETA 4 mnt</em></div>
              <div class="tl" style="padding-left:13px;font-size:9.5px">Halte Sudirman &rarr; Halte Bundaran HI</div>
              <div class="tl"><span class="dt" style="background:${XC.muted}"></span>Jalan 7 mnt</div>
            </div>
            <div class="resbtns"><div class="ghost">Detail</div><div class="solid">Mulai Navigasi</div></div>
          </div>
          <div class="res">
            <div class="r0"><span class="dur">31 mnt</span><span class="tm">08:14 &ndash; 08:45</span><span class="rl">Rute 2</span></div>
            <div class="tags"><span class="tag alt">Sedikit Jalan</span></div>
            <div class="segs"><span class="walk"></span><span class="ln"></span>
              <span class="bus" style="background:#0E5CAD">K2</span><span class="ln"></span>
              <span class="bus" style="background:#27AE60">K3</span><span class="ln"></span><span class="walk"></span></div>
            <div class="meta"><span>5 mnt jalan</span><span>2 transit</span></div>
          </div>
          <div class="res">
            <div class="r0"><span class="dur">38 mnt</span><span class="tm">08:14 &ndash; 08:52</span><span class="rl">Rute 3</span></div>
            <div class="tags"><span class="tag alt">Aksesibel</span></div>
            <div class="segs"><span class="walk"></span><span class="ln"></span>
              <span class="bus" style="background:#E84040">K1</span><span class="ln"></span><span class="walk"></span></div>
            <div class="meta"><span>13 mnt jalan</span><span>1 transit</span></div>
          </div>
        </div>
      </div>`,
    }, { tabs: true }),
  },
  {
    file: 'screen-3',
    html: xcShell({
      tab: 'Peta',
      markers: `
        <div class="usermk" style="left:47%;top:52%"></div>
        <div class="busmk go a" style="background:#FBC02D"></div>
        <div class="busmk go a" style="background:#1B6AD9;animation-delay:-4s"></div>
        <div class="busmk go b" style="background:#9E9E9E;animation-delay:-2.5s"></div>
        <div class="busmk go c" style="background:#FBC02D;animation-delay:-1.5s"></div>
        <div class="busmk go d" style="background:#1B6AD9;animation-delay:-5.5s"></div>
        <div class="busmk go d" style="background:#FBC02D;animation-delay:-1s"></div>`,
      html: `
      <div class="topcard"><div class="ib">${svg(IC.route, 19)}</div>
        <div><b>Rute &amp; Halte</b><span>Lihat daftar rute dan halte terdekat</span></div><div class="ch">${svg(IC.chev, 16)}</div></div>
      <div class="conn"><span class="d"></span>Terhubung</div>
      <div class="zoomc"><div>+</div><i></i><div>&minus;</div></div>
      <div class="legend">
        <div class="h">LEGENDA<span>${svg('<path d="m6 15 6-6 6 6"/>', 12)}</span></div>
        ${[['Rute 1 &mdash; Blok M &ndash; Kota', '#E84040'], ['Rute 2 &mdash; Pulogadung &ndash; HI', '#0E5CAD'],
           ['Rute 3 &mdash; Kalideres &ndash; Pasar Baru', '#27AE60'], ['Rute 4 &mdash; Harmoni &ndash; Pulo Gadung', '#F5A623'],
           ['Rute 5 &mdash; Kampung Melayu &ndash; Ancol', '#8B5CF6'], ['Rute 6 &mdash; Ragunan &ndash; Dukuh Atas', '#EC4899'],
           ['Rute 7 &mdash; Kp. Rambutan &ndash; Kp. Melayu', '#0EA5E9'], ['Bus delay &gt; 5 menit', '#E57373']]
          .map(([l, c]) => `<div class="r"><i style="background:${c}"></i>${l}</div>`).join('')}
      </div>
      <div class="fab">${svg('<circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>', 19)}</div>`,
    }, { tabs: true, map: true }),
  },
];

/* =========================================================================
   SidikMobile (Android, Kotlin) — id.alpha.sidik, asset inventory.
   Field app, used on landscape tablets. Strings and colours from
   values/strings.xml, values/colors.xml (#f09041, body #F4F7FE) and
   layout/activity_login, activity_dashboard, fragment_dashboard, activity_qrcode.
   ========================================================================= */
const SID = '/Volumes/Data Farid/kerja/SidikMobile/app/src/main/res';
const sidikImg = (p, mime = 'image/webp') => `data:${mime};base64,${fs.readFileSync(p).toString('base64')}`;
const SIDIK_ORANGE = '#f09041';

const sidikShell = (inner, css = '') => `<!doctype html><html><head><meta charset="utf-8"><style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{position:relative;width:1024px;height:672px;overflow:hidden;background:#F4F7FE;color:#111827;
       font-family:${FONT};-webkit-font-smoothing:antialiased}
  ${css}
</style></head><body>${inner}</body></html>`;

const SIDIK_LOGIN_T = sidikShell(`
  <div class="split">
    <aside>
      <div class="halo"></div>
      <div class="brand">
        <img src="${sidikImg(`${SID}/drawable-xxhdpi/logomark.webp`)}" alt="">
        <b>SIDIK</b>
        <span>Inventarisasi dan Distribusi</span>
      </div>
    </aside>
    <main>
      <div class="form">
        <div class="eyebrow">Sign in</div>
        <div class="lb">Username</div>
        <div class="fld">Enter your username</div>
        <div class="lb">Password</div>
        <div class="fld">Masukan Password</div>
        <div class="remember"><i></i>Remember</div>
        <div class="signin">Sign in</div>
        <div class="reg">Belum registrasi device ? <b>Register</b></div>
      </div>
    </main>
  </div>`, `
  body{background:#fff}
  .split{display:flex;height:100%}
  aside{position:relative;width:44%;height:100%;overflow:hidden;
        background:#2E3A45 url("${sidikImg(`${SID}/drawable-xxhdpi/bg_login_left.webp`)}") center/cover no-repeat}
  aside::after{content:"";position:absolute;inset:0;
        background:linear-gradient(180deg,rgba(15,21,29,.30),rgba(15,21,29,.86) 72%)}
  .halo{position:absolute;left:-140px;bottom:-200px;width:520px;height:520px;border-radius:50%;
        background:radial-gradient(closest-side,rgba(240,144,65,.42),transparent)}
  .brand{position:absolute;left:0;right:0;bottom:15%;z-index:1;text-align:center;color:#fff}
  .brand img{width:112px;display:block;margin:0 auto;filter:drop-shadow(0 14px 28px rgba(0,0,0,.35))}
  .brand b{display:block;font-size:40px;letter-spacing:7px;font-weight:800;margin-top:14px}
  .brand span{display:block;font-size:13px;letter-spacing:.6px;opacity:.82;margin-top:8px}
  main{flex:1;display:grid;place-items:center;padding:0 60px}
  .form{width:100%;max-width:380px}
  .eyebrow{font-size:12px;font-weight:700;letter-spacing:2.4px;text-transform:uppercase;color:${SIDIK_ORANGE};margin-bottom:26px}
  .lb{font-size:12px;color:#6B7280;margin:16px 0 8px}
  .fld{height:48px;border-radius:999px;border:1px solid #F2F2F5;background:#FDFDFD;
       display:flex;align-items:center;padding:0 20px;font-size:13px;color:#b3b5b7}
  .remember{display:flex;align-items:center;gap:9px;margin-top:18px;font-size:12px;color:#6B7280}
  .remember i{width:15px;height:15px;border-radius:3px;background:${SIDIK_ORANGE}}
  .signin{margin-top:22px;height:50px;border-radius:999px;background:${SIDIK_ORANGE};color:#fff;
       font-size:14px;font-weight:700;display:grid;place-items:center}
  .reg{margin-top:20px;font-size:12px;color:#6B7280}
  .reg b{color:${SIDIK_ORANGE}}`);

const sidikStat = (label, bg, icon) => `
  <div class="stat">
    <div class="ic" style="background:${bg}">${svg(icon, 20, 1.9)}</div>
    <div class="n">0</div>
    <div class="t">${label}</div>
  </div>`;

const SIDIK_DASHBOARD_T = sidikShell(`
  <div class="shell">
    <aside>
      <div class="brand">
        <img src="${sidikImg(`${SID}/drawable-xxhdpi/logomark.webp`)}" alt="">
        <div><b>SIDIK</b><span>Inventarisasi dan Distribusi</span></div>
      </div>
      <nav>
        <a class="on">${svg('<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>')}Dashboard</a>
        <a>${svg(IC.search)}Pencarian dan Filter</a>
        <a>${svg('<path d="M4 8h13l-3-3M20 16H7l3 3"/>')}Distribusi Aset</a>
        <a>${svg(IC.clock)}Riwayat Aktifitas</a>
        <a>${svg(IC.bell)}Pesan</a>
        <a>${svg('<circle cx="12" cy="8" r="3.4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>')}Administrasi</a>
      </nav>
    </aside>
    <div class="right">
      <header>
        <div class="who">
          <div class="ava"><img src="${sidikImg(`${SID}/drawable/profile.webp`)}" alt=""></div>
          <div><b>Farid S.</b><span>Asset Admin</span></div>
        </div>
        <div class="tools">
          <div class="date"><b>10 Oktober 2023</b><span>13:00</span></div>
          <div class="ib">${svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1A1.6 1.6 0 0 0 9 19.4a1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.6 1.6 0 0 0 4.6 9a1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1Z"/>')}</div>
          <div class="ib">${svg(IC.bell)}</div>
        </div>
      </header>
      <div class="body">
        <h1>Pengelolaan Aset</h1>
        <div class="stats">
          ${sidikStat('Rusak Ringan', '#F04F47', '<path d="M12 3 2 20h20L12 3Z"/><path d="M12 9v5"/><circle cx="12" cy="17" r=".8" fill="currentColor" stroke="none"/>')}
          ${sidikStat('Rusak Berat', '#b73054', '<path d="M12 3 2 20h20L12 3Z"/><path d="M12 9v5"/><circle cx="12" cy="17" r=".8" fill="currentColor" stroke="none"/>')}
          ${sidikStat('Serviceable', '#11C15B', IC.check)}
          ${sidikStat('Unserviceable', '#f09041', '<circle cx="12" cy="12" r="8.5"/><path d="m7 7 10 10"/>')}
        </div>
        <div class="lower">
          <section class="panel search">
            <div class="ph">${svg(IC.search)}<span>Cari aset atau kode label</span></div>
            <div class="chips">
              <b class="on">Serviceable</b><b>Rusak Ringan</b><b>Rusak Berat</b><b>Unserviceable</b>
            </div>
            <div class="rows">
              <div class="row"><i class="chip">${svg('<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><path d="M14 14h3v3h-3zM20 14h1M14 20h3M20 18v3"/>', 20, 1.7)}</i><div><b>Belum ada hasil</b><span>Pindai kode QR pada label aset untuk mulai</span></div></div>
            </div>
          </section>
          <section class="panel actions">
            <div class="h">Distribusi Aset</div>
            <div class="act"><i>${svg('<path d="M4 8h13l-3-3M20 16H7l3 3"/>', 18)}</i><div><b>Riwayat Distribusi</b><span>Serah terima dan pengiriman aset</span></div><em>${svg(IC.chev, 16)}</em></div>
            <div class="act"><i>${svg(IC.clock, 18)}</i><div><b>Riwayat Aktifitas</b><span>Perubahan kondisi setiap aset</span></div><em>${svg(IC.chev, 16)}</em></div>
          </section>
        </div>
      </div>
    </div>
  </div>`, `
  body{display:flex;background:#F4F7FE}
  .shell{display:flex;width:100%;height:100%}
  aside{width:238px;flex:none;background:#fff;border-right:1px solid #E8EEF9;padding:22px 16px;display:flex;flex-direction:column;gap:26px}
  .brand{display:flex;align-items:center;gap:11px;padding:0 6px}
  .brand img{width:38px}
  .brand b{display:block;font-size:16px;font-weight:800;letter-spacing:1.4px}
  .brand span{display:block;font-size:10.5px;color:#6B7280;margin-top:2px}
  nav{display:flex;flex-direction:column;gap:4px}
  nav a{display:flex;align-items:center;gap:11px;padding:11px 12px;border-radius:10px;font-size:12.5px;
        color:#6B7280;font-weight:600}
  nav a svg{flex:none;color:#9AA6B8}
  nav a.on{background:rgba(240,144,65,.12);color:${SIDIK_ORANGE}}
  nav a.on svg{color:${SIDIK_ORANGE}}
  .right{flex:1;display:flex;flex-direction:column;min-width:0}
  header{height:76px;flex:none;background:#fff;border-bottom:1px solid #E8EEF9;display:flex;align-items:center;
         gap:14px;padding:0 26px}
  .who{display:flex;align-items:center;gap:11px}
  .ava{width:40px;height:40px;border-radius:50%;overflow:hidden;background:#E8EEF9}
  .ava img{width:100%;height:100%;object-fit:cover;display:block}
  .who b{display:block;font-size:13px;font-weight:700}
  .who span{display:block;font-size:10.5px;color:#6B7280}
  .tools{margin-left:auto;display:flex;align-items:center;gap:10px}
  .date{text-align:right;font-size:10.5px;color:#6B7280;margin-right:6px}
  .date b{display:block;font-size:11.5px;color:#111827}
  .ib{width:36px;height:36px;border-radius:50%;background:#F4F7FE;display:grid;place-items:center;color:#6B7280}
  .body{flex:1;padding:24px 26px;display:flex;flex-direction:column;gap:18px;min-height:0}
  h1{font-size:19px;font-weight:800;letter-spacing:-.2px}
  .stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
  .stat{background:#fff;border-radius:14px;padding:18px 18px 16px;box-shadow:0 8px 22px rgba(17,24,39,.05)}
  .stat .ic{width:38px;height:38px;border-radius:11px;display:grid;place-items:center;color:#fff}
  .stat .n{font-size:32px;font-weight:800;margin-top:16px;line-height:1}
  .stat .t{font-size:11.5px;color:#6B7280;margin-top:6px}
  .lower{display:grid;grid-template-columns:1.55fr 1fr;gap:14px;flex:1;min-height:0}
  .panel{background:#fff;border-radius:14px;box-shadow:0 8px 22px rgba(17,24,39,.05);padding:18px}
  .search{display:flex;flex-direction:column;gap:14px}
  .ph{height:44px;border-radius:999px;background:#F4F7FE;display:flex;align-items:center;gap:10px;
      padding:0 18px;color:#9AA6B8;font-size:12.5px}
  .chips{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  .chips b{font-size:11px;font-weight:600;color:#6B7280;border:1px solid #E8EEF9;border-radius:999px;
         padding:7px 12px;text-align:center}
  .chips b.on{background:${SIDIK_ORANGE};border-color:${SIDIK_ORANGE};color:#fff}
  .rows{flex:1;border:1px dashed #E2E8F4;border-radius:12px;display:grid;place-items:center;padding:18px}
  .row{display:flex;align-items:center;gap:13px;text-align:left}
  .row .chip{width:44px;height:44px;border-radius:12px;background:rgba(240,144,65,.12);color:${SIDIK_ORANGE};
        display:grid;place-items:center;flex:none}
  .row b{display:block;font-size:12.5px}
  .row span{display:block;font-size:11px;color:#6B7280;margin-top:3px}
  .actions{display:flex;flex-direction:column;gap:12px}
  .actions .h{font-size:12.5px;font-weight:700;color:#111827}
  .act{display:flex;align-items:center;gap:12px;padding:13px;border-radius:12px;background:#F9FBFE;border:1px solid #EDF2FA}
  .act i{width:34px;height:34px;border-radius:10px;background:rgba(240,144,65,.13);color:${SIDIK_ORANGE};
        display:grid;place-items:center;flex:none}
  .act b{display:block;font-size:12px;font-weight:700}
  .act span{display:block;font-size:10.5px;color:#6B7280;margin-top:2px}
  .act em{margin-left:auto;color:#B8C2D2;font-style:normal}`);

const SIDIK_QR_T = sidikShell(`
  <div class="cam"></div>
  <div class="shade"></div>
  <div class="frame"><i class="c c1"></i><i class="c c2"></i><i class="c c3"></i><i class="c c4"></i></div>
  <div class="back">${svg('<path d="m15 6-6 6 6 6"/>', 26, 2)}</div>
  <div class="hint">Arahkan kamera ke kode QR pada label aset</div>`, `
  body{background:#0d0f12}
  .cam{position:absolute;inset:0;background:
      radial-gradient(55% 40% at 50% 44%,#2b3038 0%,#15181d 62%,#0b0d10 100%)}
  .cam::before{content:"";position:absolute;inset:0;
      background:repeating-linear-gradient(115deg,rgba(255,255,255,.035) 0 2px,transparent 2px 7px)}
  .shade{position:absolute;inset:0;background:rgba(0,0,0,.45)}
  .frame{position:absolute;top:48%;left:50%;width:300px;height:300px;transform:translate(-50%,-50%);
      border-radius:8px;box-shadow:0 0 0 3000px rgba(0,0,0,.26)}
  .c{position:absolute;width:44px;height:44px;border:4px solid ${SIDIK_ORANGE}}
  .c1{top:-2px;left:-2px;border-right:0;border-bottom:0;border-radius:8px 0 0 0}
  .c2{top:-2px;right:-2px;border-left:0;border-bottom:0;border-radius:0 8px 0 0}
  .c3{bottom:-2px;left:-2px;border-right:0;border-top:0;border-radius:0 0 0 8px}
  .c4{bottom:-2px;right:-2px;border-left:0;border-top:0;border-radius:0 0 8px 0}
  .back{position:absolute;top:22px;left:26px;width:52px;height:52px;border-radius:50%;
      background:rgba(255,255,255,.10);color:#fff;display:grid;place-items:center}
  .hint{position:absolute;left:0;right:0;bottom:52px;text-align:center;color:rgba(255,255,255,.72);
      font-size:12.5px;letter-spacing:.2px}`);

/* ---------- write ---------- */
const all = [
  ...locoScreens.map((s, i) => ({ slug: 'locoandroid', n: i + 1, w: 1024, h: 672, html: s.html })),
  { slug: 'sidikmobile', n: 1, w: 1024, h: 672, html: SIDIK_LOGIN_T },
  { slug: 'sidikmobile', n: 2, w: 1024, h: 672, html: SIDIK_DASHBOARD_T },
  { slug: 'sidikmobile', n: 3, w: 1024, h: 672, html: SIDIK_QR_T },
  ...jplScreens.map((s, i) => ({ slug: 'jplmonitor', n: i + 1, w: 1024, h: 672, html: s.html })),
  ...pisScreens.map((s, i) => ({ slug: 'xora-pis', n: i + 1, w: 1024, h: 672, html: s.html })),
  ...xcScreens.map((s, i) => ({ slug: 'xora-connect', n: i + 1, w: 390, h: 845, html: s.html })),
];
for (const s of all) {
  const f = path.join(dir(s.slug), `screen-${s.n}.html`);
  fs.writeFileSync(f, s.html);
  s.file = f;
}
console.log(JSON.stringify(all.map(({ slug, n, w, h, file }) => ({ slug, n, w, h, file })), null, 1));
