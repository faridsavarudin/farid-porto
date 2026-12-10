/**
 * Static screens for the four compact-card projects that have real source on
 * disk, built from their actual UI source (layout XML / Dart widget trees,
 * verbatim strings, theme colours, real image assets) as HTML so Playwright can
 * screenshot them. No Gradle, SDK, emulator or device involved.
 *
 *   node scripts/render-compact.mjs
 *
 * Sources:
 *   islamic-mind  /Volumes/Data Farid/kerja/kerja/islamicmind  (Flutter, GetX)
 *   kendali       /Volumes/Data Farid/kerja/kerja/kendali       (Flutter, BLoC)
 *   ars-ar-vr     /Volumes/Data Farid/kerja/kerja/android      (Android, Java+Kotlin)
 *   my-nissan-car /Volumes/Data Farid/kerja/kerja/kerja/nissan-android (Android, Java)
 *
 * Writes /tmp/porto-screens/<slug>/screen-1.html (390x845 phone).
 */
import fs from 'node:fs';
import path from 'node:path';

const OUT = '/tmp/porto-screens';
const FONT = 'Roboto,"Helvetica Neue",Helvetica,Arial,sans-serif';

const data = (p) => `data:image/png;base64,${fs.readFileSync(p).toString('base64')}`;
const dataW = (p) => `data:image/webp;base64,${fs.readFileSync(p).toString('base64')}`;

const IM = '/Volumes/Data Farid/kerja/kerja/islamicmind/assets/images/learn-icon';
const ARS = '/Volumes/Data Farid/kerja/kerja/android/app/src/main/res/drawable-xxhdpi';
const NIS = '/Volumes/Data Farid/kerja/kerja/kerja/nissan-android/app/src/main/res/drawable-hdpi';

const dir = (slug) => {
  const d = path.join(OUT, slug);
  fs.mkdirSync(d, { recursive: true });
  return d;
};

/* =========================================================================
   islamic-mind — AssessmentResultView (Flutter)
   Colours: lib/app/core/config/variable.dart
   ========================================================================= */
const ISLAMIC = `
<!doctype html><html><head><meta charset="utf-8"><style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{width:390px;height:845px;overflow:hidden;background:#fff;color:#3D4551;font-family:${FONT};-webkit-font-smoothing:antialiased}
  .hd{position:relative;height:407px;overflow:hidden;
      background:linear-gradient(to bottom,#27B9ED 0%,#4FC9EE 52%,#81DEF0 100%)}
  .shadow{position:absolute;top:0;left:0;width:100%;display:block}
  .top{position:absolute;top:30px;left:0;right:0;display:flex;flex-direction:column;align-items:center}
  .top img{height:57px;display:block}
  .top b{color:#fff;font-size:17px;font-weight:700;margin-top:7px}
  .top i{color:#fff;font-size:17px;font-weight:700;font-style:normal;margin-top:5px}
  .starbg{position:absolute;bottom:126px;left:0;width:390px;display:block}
  .masjid{position:absolute;bottom:81px;left:22.5px;width:345px;display:block}
  .avatar{position:absolute;bottom:86px;left:67px;width:256px;display:block}
  .cyan{position:absolute;bottom:0;left:0;width:100%;height:86px;background:#2C8DB0}
  .whitebar{position:absolute;bottom:0;left:0;width:100%;height:43px;background:#fff;border-radius:10px 10px 0 0}
  .summary{position:absolute;bottom:0;left:20px;width:350px}
  .summary .shadowcard{position:absolute;left:0;bottom:0;width:350px;height:93px;border-radius:10px;background:#FBB943}
  .summary .card{position:relative;height:88px;margin-top:5px;border-radius:10px;background:#FCC959;
      padding:10px 20px;display:flex;align-items:flex-end}
  .summary .col{flex:1;display:flex;flex-direction:column}
  .summary .r{text-align:right;align-items:flex-end}
  .summary .l{align-items:flex-start;margin-left:30px}
  .summary .lb{color:#fff;font-size:20px;font-weight:700}
  .summary .vl{color:#fff;font-size:40px;font-weight:700;line-height:1.05}
  .body{padding-top:16px;display:flex;flex-direction:column;align-items:center}
  .stats{display:flex;gap:20px;justify-content:center;width:100%}
  .stat{text-align:center}
  .stat .cap{font-size:20px;font-weight:700}
  .stat .val{font-size:30px;font-weight:700;color:#014F34;margin-top:15px}
  .prev{margin-top:20px;width:274px;height:48px;border-radius:25px;background:#2C8DB0;
      display:flex;align-items:center;justify-content:center;gap:10px;color:#fff;font-size:17px;font-weight:700}
  .prev svg{flex:none}
  .detail{margin:14px 20px 6px;width:350px;padding:18px 15px;border-radius:10px;background:#E4E4E4}
  .row{display:flex;margin-bottom:10px}
  .row:last-child{margin-bottom:0}
  .row .k{color:#3D4551;font-size:17px;font-weight:500;width:150px}
  .row .v{color:#3D4551;font-size:17px;font-weight:400;margin-left:auto}
  .acts{display:flex;gap:15px;justify-content:center;width:100%;margin-top:12px}
  .act{width:160px;height:49px;display:grid;place-items:center;border:1px solid;border-radius:25px;
      color:#fff;font-size:20px;font-weight:700}
</style></head><body>
  <div class="hd">
    <img class="shadow" src="${data(`${IM}/shadow-top.png`)}" alt="">
    <div class="top">
      <img src="${data(`${IM}/lesson-complete.png`)}" alt="Lesson complete">
      <b>Total 10 Question</b>
      <i>You got 8 answer correct!</i>
    </div>
    <img class="starbg" src="${data(`${IM}/star-bg.png`)}" alt="">
    <img class="masjid" src="${data(`${IM}/masjid.png`)}" alt="">
    <img class="avatar" src="${data(`${IM}/avatar-result.png`)}" alt="">
    <div class="cyan"></div><div class="whitebar"></div>
    <div class="summary">
      <div class="shadowcard"></div>
      <div class="card">
        <div class="col r"><span class="lb">Score</span><span class="vl">80</span></div>
        <div class="col l"><span class="lb">Mark</span><span class="vl">A</span></div>
      </div>
    </div>
  </div>
  <div class="body">
    <div class="stats">
      <div class="stat"><div class="cap" style="color:#43AA8B">Correct</div><div class="val">8</div></div>
      <div class="stat"><div class="cap" style="color:#FF5252">Incorrect</div><div class="val">1</div></div>
      <div class="stat"><div class="cap" style="color:#80A79A">Skip</div><div class="val">1</div></div>
    </div>
    <div class="prev">
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-6-4-6 4Z"/></svg>
      See Previous question
    </div>
    <div class="detail">
      <div class="row"><span class="k">Start Time</span><span class="v">10:04:12</span></div>
      <div class="row"><span class="k">Finished Time</span><span class="v">10:12:24</span></div>
      <div class="row"><span class="k">Elapsed Time</span><span class="v">8 minute 12 second</span></div>
      <div class="row"><span class="k">Avg time per question</span><span class="v">49 second</span></div>
    </div>
    <div class="acts">
      <div class="act" style="background:#EDAD14;border-color:#EDAD14">Retry</div>
      <div class="act" style="background:#407F7E;border-color:#407F7E">Finish</div>
    </div>
  </div>
</body></html>`;

/* =========================================================================
   kendali — RegistrationScreen (Flutter, BLoC)
   Colours: lib/shared/styles/colors.dart, typo.dart; fields: shared/widgets/input_form.dart
   ========================================================================= */
const field = (title, hint, extra = '') => `
  <label class="fl">${title}</label>
  <div class="fld"${extra}>${hint}</div>`;

const KENDALI = `
<!doctype html><html><head><meta charset="utf-8"><style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{width:390px;height:845px;overflow:hidden;background:#F3F7F8;color:#000;
       font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased}
  .appbar{height:56px;display:flex;align-items:center;padding-left:30px;color:#000;font-size:22px}
  .appbar svg{display:block}
  .pad{padding:20px 40px}
  h1{color:#4B7EE2;font-size:36px;font-weight:700;line-height:1.15}
  .fl{display:block;font-size:15px;font-weight:700;color:#000;margin-top:10px}
  .fld{height:42px;margin:10px 0;border-radius:15px;background:#fff;border:1px solid transparent;
      display:flex;align-items:center;padding:0 20px;font-size:13px;font-weight:300;color:#757575}
  .btn{height:50px;margin:10px 0;border-radius:20px;background:#4B7EE2;border:1px solid #0099EF;
      display:grid;place-items:center;color:#fff;font-size:14px}
  .foot{margin-top:16px;font-size:14px;color:#000}
  .foot a{color:#4B7EE2;text-decoration:none}
</style></head><body>
  <div class="appbar">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2"
         stroke-linecap="round" stroke-linejoin="round"><path d="m14 6-6 6 6 6"/></svg>
  </div>
  <div class="pad">
    <h1>Daftar</h1>
    <div style="height:20px"></div>
    ${field('Nama Lengkap', 'Nama Lengkap')}
    ${field('Email', 'Email')}
    ${field('Password', '&bull; &bull; &bull; &bull; &bull; &bull; &bull; &bull;')}
    ${field('Nomor Telepon', 'Telp')}
    ${field('Instansi / Perusahaan', 'Instansi / Perusahaan')}
    ${field('Sub Instansi', 'Sub Instansi')}
    ${field('Unit', 'Unit')}
    ${field('Sub Unit', 'Sub Unit')}
    <div class="btn">Register</div>
    <div class="foot">Sudah punya akun Kendali ? <a href="#">Masuk</a></div>
  </div>
</body></html>`;

/* =========================================================================
   ars-ar-vr — CreatePostActivity (Android, Kotlin)
   Layout: res/layout/activity_create_post.xml + item_create_post.xml
   Theme: AppTheme, android:colorBackground = black
   ========================================================================= */
const ARS_CELLS = [
  ['Images', 'create_image'], ['Video', 'create_video'], ['Stopmotion', 'create_stopmotion'],
  ['AR Image', 'create_arimage'], ['Virtual Reality', 'create_vr'], ['Slideshow', 'create_slideshow'],
  ['Text', 'create_text'],
];

const ARS_SCREEN = `
<!doctype html><html><head><meta charset="utf-8"><style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{width:390px;height:845px;overflow:hidden;background:#000;color:#fff;
       font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased}
  .top{position:relative;height:48px;margin:21px 21px 0 18px}
  .top .back{position:absolute;left:0;top:0;width:48px;height:48px;display:grid;place-items:center}
  .top .back img{width:24px}
  .top .cam{position:absolute;right:0;top:8px;width:32px;height:32px}
  .top .cam img{width:32px;height:32px;object-fit:contain}
  .wrap{padding:0 21px}
  h1{font-size:29px;font-weight:400;letter-spacing:.05em;margin:36px 0 0 4px}
  .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:21px}
  .cell{border:1px solid #4D4D4D;padding:13px;display:flex;flex-direction:column;align-items:center}
  .cell img{width:55px;height:25px;object-fit:contain;display:block}
  .cell span{margin-top:3px;font-size:11px;text-align:center;letter-spacing:.05em;line-height:1.25}
  .product{margin-top:40px;display:flex;align-items:center;gap:21px;padding-bottom:24px}
  .product img{width:44px;height:44px;display:block}
  .product b{flex:1;font-size:15px;font-weight:400;letter-spacing:.05em}
  .product svg{color:#8E8E8E;flex:none}
</style></head><body>
  <div class="top">
    <div class="back"><img src="${dataW(`${ARS}/navbar_back_w.webp`)}" alt="Back"></div>
    <div class="cam"><img src="${dataW(`${ARS}/navbar_camera_inactive.webp`)}" alt="Camera"></div>
  </div>
  <div class="wrap">
    <h1>New Upload</h1>
    <div class="grid">
      ${ARS_CELLS.map(([label, icon]) => `
      <div class="cell"><img src="${dataW(`${ARS}/${icon}.webp`)}" alt=""><span>${label}</span></div>`).join('')}
    </div>
    <div class="product">
      <img src="${dataW(`${ARS}/upload_product.webp`)}" alt="">
      <b>Post a Product</b>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
           stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>
    </div>
  </div>
</body></html>`;

/* =========================================================================
   my-nissan-car — BookingServiceAct (Android, Java)
   Layout: res/layout/activity_booking_service.xml + list_item_booking_service.xml
   Colours: res/values/colors.xml
   ========================================================================= */
const NISSAN_ROW = `
  <div class="item">
    <div class="left"><b>X-TRAIL 2015</b><span>Service 10.000 KM</span></div>
    <div class="right"><span style="color:#141211">20 Des 2015</span><span class="status">Confirmed</span></div>
  </div>`;

const NISSAN = `
<!doctype html><html><head><meta charset="utf-8"><style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{width:390px;height:845px;overflow:hidden;background:#fff;color:#141211;
       font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;
       display:flex;flex-direction:column}
  .bar{height:56px;position:relative;flex:none;background:#fff}
  .bar .back{position:absolute;left:0;top:0;width:56px;height:56px;display:grid;place-items:center}
  .bar .back img{width:24px;display:block}
  .bar b{position:absolute;inset:0;display:grid;place-items:center;color:#C71633;font-size:18px;
      font-weight:400;letter-spacing:.06em;text-transform:uppercase}
  .sect{flex:none;background:#F4F4F4;color:#828283;font-size:15px;font-weight:700;
      letter-spacing:.06em;text-transform:uppercase;padding:8px 16px}
  .list{flex:1;overflow:hidden}
  .item{display:flex;justify-content:space-between;align-items:flex-start;background:#fff;padding:16px}
  .item b{display:block;font-size:15px;font-weight:700}
  .item .left span{display:block;font-size:15px;margin-top:4px}
  .item .right{text-align:right;font-size:15px}
  .item .right .status{display:block;margin-top:4px;text-transform:uppercase;color:#141211}
  .add{margin:24px;height:48px;flex:none;background:#C71633;color:#fff;font-size:15px;letter-spacing:.06em;
      border:none;display:grid;place-items:center}
</style></head><body>
  <div class="bar">
    <div class="back"><img src="${data(`${NIS}/ic_navbar_arrow_back.png`)}" alt="Back"></div>
    <b>Booking Service</b>
  </div>
  <div class="sect">My Booking</div>
  <div class="list">${NISSAN_ROW}${NISSAN_ROW.replace('X-TRAIL 2015', 'GRAND LIVINA 2018').replace('Service 10.000 KM', 'Service 20.000 KM').replace('20 Des 2015', '4 Jan 2016')}</div>
  <div class="add">ADD BOOKING FOR SERVICE</div>
</body></html>`;

/* ---------- write ---------- */
const all = [
  { slug: 'islamic-mind', html: ISLAMIC },
  { slug: 'kendali', html: KENDALI },
  { slug: "ars-ar-vr", html: ARS_SCREEN },
  { slug: 'my-nissan-car', html: NISSAN },
];
for (const s of all) {
  const f = path.join(dir(s.slug), 'screen-1.html');
  fs.writeFileSync(f, s.html);
  s.file = f;
}
console.log(JSON.stringify(all.map(({ slug, file }) => ({ slug, file })), null, 1));
