/**
 * Static screens for the compact-card projects that have real source on disk,
 * built from their actual UI source (layout XML / Dart widget trees, verbatim
 * strings, theme colours, real image assets) as HTML so Playwright can
 * screenshot them. No Gradle, SDK, emulator or device involved.
 *
 *   node scripts/render-compact.mjs
 *
 * Sources:
 *   islamic-mind  /Volumes/Data Farid/kerja/kerja/islamicmind  (Flutter, GetX)
 *   kendali       /Volumes/Data Farid/kerja/kerja/kendali       (Flutter, BLoC)
 *   ars-ar-vr     /Volumes/Data Farid/kerja/kerja/android      (Android, Java+Kotlin)
 *   my-nissan-car /Volumes/Data Farid/kerja/kerja/kerja/nissan-android (Android, Java)
 *   astrnt        /Volumes/Data Farid/kerja/kerja/android-qna copy 3/android-qna-sdk/sample
 *   seo-pulse     /Users/farid/seo-pulse (FastAPI data model + Astro page; desktop layout illustrative)
 *   spbe-tata-kelola  see scripts/render-spbe.mjs
 *
 * Writes /tmp/porto-screens/<slug>/screen-N.html (390x845 phone).
 */
import fs from 'node:fs';
import path from 'node:path';

const OUT = '/tmp/porto-screens';
const FONT = 'Roboto,"Helvetica Neue",Helvetica,Arial,sans-serif';

const data = (p) => `data:image/png;base64,${fs.readFileSync(p).toString('base64')}`;
const dataW = (p) => `data:image/webp;base64,${fs.readFileSync(p).toString('base64')}`;
const dataJ = (p) => fs.existsSync(p) ? `data:image/jpeg;base64,${fs.readFileSync(p).toString('base64')}` : ''; // stock photos lived in /tmp; blank when gone

const IMG = '/Volumes/Data Farid/kerja/kerja/islamicmind/assets/images';
const IM = `${IMG}/learn-icon`;
const KD = '/Volumes/Data Farid/kerja/kerja/kendali/assets/images';
const ARS = '/Volumes/Data Farid/kerja/kerja/android/app/src/main/res/drawable-xxhdpi';
const NIS = '/Volumes/Data Farid/kerja/kerja/kerja/nissan-android/app/src/main/res/drawable-hdpi';

const dir = (slug) => {
  const d = path.join(OUT, slug);
  fs.mkdirSync(d, { recursive: true });
  return d;
};
const html = (body) => `<!doctype html><html><head><meta charset="utf-8"><style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{position:relative;width:390px;height:845px;overflow:hidden;font-family:${FONT};-webkit-font-smoothing:antialiased}
</style></head><body>${body}</body></html>`;

/* =========================================================================
   islamic-mind (Flutter, lib/app/modules/*)
   Colours: lib/app/core/config/variable.dart
   ========================================================================= */

const ISLAMIC_RESULT = html(`
<style>
  body{background:#fff;color:#3D4551}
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
</style>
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
  </div>`);

const ISLAMIC_HOME = html(`
<style>
  body{background:#fff url("${data(`${IMG}/home/background-home.png`)}") center top/cover no-repeat;color:#3D4551}
  .header{position:absolute;top:0;left:0;width:100%;height:353px;
      background:url("${data(`${IMG}/home/header-home.png`)}") center top/100% 100% no-repeat}
  .top{position:absolute;top:16px;left:20px;width:350px;display:flex;justify-content:space-between;align-items:center}
  .top .logo{height:54px;display:block}
  .top .right{display:flex;align-items:center;gap:7px}
  .top .right img.bolt{height:26px;display:block}
  .top .xp{color:#E6EDEB;font-weight:800;font-size:16px}
  .top .right .ava{width:32px;height:32px;display:block;margin-left:3px}
  .learn{position:absolute;top:109px;right:48.75px;text-align:left}
  .learn .a{color:#fff;font-weight:500;font-size:20px}
  .learn .b{color:#fff;font-weight:500;font-size:27px;line-height:1.15}
  .learn .c{color:#fff;font-weight:400;font-size:17px;margin-top:7px}
  .learn .btn{margin-top:10px;width:135px;height:55px;border-radius:10px;background:#DD6004;
      box-shadow:0 4px 0 #F88801;display:grid;place-items:center;color:#fff;font-size:15px;font-weight:700}
  .hero{position:absolute;top:122px;left:10px;width:214px;display:block}
  .mid{position:absolute;top:287px;left:20px;width:350px;height:124px;border-radius:10px;background:#FDD100;overflow:visible}
  .mid .txt{position:absolute;top:25px;left:30px}
  .mid .txt b{display:block;color:#40807E;font-size:20px;font-weight:700}
  .mid .txt span{display:block;color:#40807E;font-size:15px;font-weight:700;margin-top:7px}
  .mid .pic{position:absolute;bottom:0;right:0;width:140px;display:block}
  .mid .menu{position:absolute;bottom:-27px;left:20px;display:flex;gap:15px}
  .mid .menu img{width:55px;height:55px;display:block}
  .menu2{position:absolute;top:467px;left:0;width:100%;display:flex;justify-content:center}
  .menu2 .btn{width:135px;height:135px;margin:7.5px;border-radius:10px;display:grid;place-items:center}
  .menu2 .btn img{width:70px;display:block}
  .menu2 .learn1{background:#40807E;box-shadow:0 6px 0 #5DCAA9}
  .menu2 .learn2{background:#F66A03;box-shadow:0 6px 0 #FFB978}
  .menu2 .lb1{background:#FBB817;box-shadow:0 6px 0 #D79B09}
  .menu2 .lb2{background:#2C8DB0;box-shadow:0 6px 0 #27B9ED}
  .menu2 .lb3{background:#E31A37;box-shadow:0 6px 0 #FF7070}
  .menu2 .lb4{background:#6F4CBA;box-shadow:0 6px 0 #B08AFF}
  .menu2{flex-direction:column;align-items:center}
  .menu2 .row{display:flex;justify-content:center}
</style>
  <div class="header"></div>
  <div class="top">
    <img class="logo" src="${data(`${IMG}/logo-login.png`)}" alt="Islamic Mind">
    <div class="right">
      <img class="bolt" src="${data(`${IMG}/home/light-bolt.png`)}" alt="">
      <span class="xp">120 xp</span>
      <img class="ava" src="${data(`${IMG}/home/avatar.png`)}" alt="">
    </div>
  </div>
  <div class="learn">
    <div class="a">Learn more on</div>
    <div class="b">Islamic Mind</div>
    <div class="c">Youtube Channel</div>
    <div class="btn">Watch Now</div>
  </div>
  <img class="hero" src="${data(`${IMG}/home/avatar-home-1.png`)}" alt="">
  <div class="mid">
    <div class="txt"><b>Assalamualaikum !</b><span>How are you today?</span></div>
    <img class="pic" src="${data(`${IMG}/home/avatar-home-2.png`)}" alt="">
    <div class="menu">
      <img src="${data(`${IMG}/home/lonceng.png`)}" alt="">
      <img src="${data(`${IMG}/home/chat.png`)}" alt="">
      <img src="${data(`${IMG}/home/shop.png`)}" alt="">
    </div>
  </div>
  <div class="menu2">
    <div class="row">
      <div class="btn learn1"><img src="${data(`${IMG}/home/learn.png`)}" alt="Learn"></div>
      <div class="btn learn2"><img src="${data(`${IMG}/home/assesment.png`)}" alt="Assessment"></div>
    </div>
    <div class="row">
      <div class="btn lb1"><img src="${data(`${IMG}/home/leaderbord.png`)}" alt="Leaderboard"></div>
      <div class="btn lb2"><img src="${data(`${IMG}/home/al-quran.png`)}" alt="Al-Quran"></div>
    </div>
    <div class="row">
      <div class="btn lb3"><img src="${data(`${IMG}/home/daily-doa.png`)}" alt="Daily Doa"></div>
      <div class="btn lb4"><img src="${data(`${IMG}/home/let-play.png`)}" alt="Let's Play"></div>
    </div>
  </div>`);

const ISLAMIC_QUIZ = html(`
<style>
  body{background:#F3F6F5;color:#3D4551;display:flex;flex-direction:column}
  .hd{position:relative;height:91px;flex:none;background:linear-gradient(to right,#43AA8B,#6FDB8D);
      display:grid;place-items:center}
  .hd b{color:#fff;font-size:25px;font-weight:700}
  .hd img{position:absolute;left:20px;width:25px;display:block}
  .sub{flex:none;background:#407F7E;padding:18px 20px;display:flex;flex-direction:column;gap:10px}
  .stars{display:flex;gap:19px}
  .stars img{width:16px;display:block}
  .dots{display:flex;gap:19px;align-items:center}
  .dot{width:20px;height:20px;border-radius:50%;background:#81DEF0;padding:4px}
  .dot i{display:block;width:100%;height:100%;border-radius:50%;background:#fff}
  .dot.on{background:#fff}.dot.on i{background:#5DCAA9}
  .dot.done{background:#90BE6D}.dot.done i{background:#fff}
  .wrap{flex:1;padding:20px 10px 0;position:relative}
  .q{position:relative;width:370px;margin:0 auto;height:250px}
  .q .back{position:absolute;top:5px;left:0;width:100%;height:245px;border-radius:10px;background:#CCDBD6}
  .q .card{position:relative;width:370px;height:245px;background:#fff;border-radius:10px;padding:20px;
      font-size:17px;line-height:1.6}
  .opts{padding:0 20px;display:flex;flex-direction:column;gap:10px;margin-top:20px}
  .opt{height:52px;border-radius:10px;background:#E6ECEA;display:flex;align-items:center;gap:14px;padding:0 15px;
      font-size:15px}
  .radio{width:20px;height:20px;border-radius:50%;background:#27B9ED;padding:4px;flex:none}
  .radio i{display:block;width:100%;height:100%;border-radius:50%;background:#fff}
  .foot{margin-top:auto;height:130px;position:relative;flex:none}
  .foot .b1{position:absolute;bottom:0;left:0;width:100%;height:104px;background:#CCDBD6;border-radius:10px 10px 0 0}
  .foot .b2{position:absolute;bottom:0;left:0;width:100%;height:99px;background:#fff;border-radius:10px 10px 0 0;
      display:flex;align-items:center;padding:0 30px;gap:20px}
  .foot .b2 img{width:45px;display:block}
  .foot .next{width:260px;height:43px;border-radius:10px;background:#27B9ED;box-shadow:0 3px 0 #27B9ED;
      display:grid;place-items:center;color:#fff;font-size:20px;font-weight:700}
</style>
  <div class="hd"><img src="${data(`${IMG}/left-icon.png`)}" alt=""><b>Taqwa</b></div>
  <div class="sub">
    <div class="stars">${[0, 1, 2].map(() => `<img src="${data(`${IM}/start.png`)}" alt="">`).join('')}</div>
    <div class="dots">
      <span class="dot done"><i></i></span>
      <span class="dot done"><i></i></span>
      <span class="dot on"><i></i></span>
      <span class="dot"><i></i></span>
      <span class="dot"><i></i></span>
    </div>
  </div>
  <div class="wrap">
    <div class="q">
      <div class="back"></div>
      <div class="card">Berikut ini yang termasuk rukun Islam adalah …</div>
    </div>
    <div class="opts">
      <div class="opt"><span class="radio"><i></i></span>Syahadat</div>
      <div class="opt"><span class="radio"><i></i></span>Shalat</div>
      <div class="opt"><span class="radio"><i></i></span>Zakat</div>
      <div class="opt"><span class="radio"><i></i></span>Semua benar</div>
    </div>
  </div>
  <div class="foot">
    <div class="b1"></div>
    <div class="b2">
      <img src="${data(`${IM}/help-icon.png`)}" alt="">
      <div class="next">Next</div>
    </div>
  </div>`);

/* =========================================================================
   kendali (Flutter, lib/pages/*)
   Colours: lib/shared/styles/colors.dart, typo.dart
   ========================================================================= */

const kdField = (title, hint, extra = '') => `
  <label class="fl">${title}</label>
  <div class="fld"${extra}>${hint}</div>`;

const KENDALI_REGISTER = html(`
<style>
  body{background:#F3F7F8;color:#000;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif}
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
</style>
  <div class="appbar">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2"
         stroke-linecap="round" stroke-linejoin="round"><path d="m14 6-6 6 6 6"/></svg>
  </div>
  <div class="pad">
    <h1>Daftar</h1>
    <div style="height:20px"></div>
    ${kdField('Nama Lengkap', 'Nama Lengkap')}
    ${kdField('Email', 'Email')}
    ${kdField('Password', '&bull; &bull; &bull; &bull; &bull; &bull; &bull; &bull;')}
    ${kdField('Nomor Telepon', 'Telp')}
    ${kdField('Instansi / Perusahaan', 'Instansi / Perusahaan')}
    ${kdField('Sub Instansi', 'Sub Instansi')}
    ${kdField('Unit', 'Unit')}
    ${kdField('Sub Unit', 'Sub Unit')}
    <div class="btn">Register</div>
    <div class="foot">Sudah punya akun Kendali ? <a href="#">Masuk</a></div>
  </div>`);

const KENDALI_LOGIN = html(`
<style>
  body{background:#fff;color:rgba(0,0,0,.87);font-family:"Helvetica Neue",Helvetica,Arial,sans-serif}
  .pad{padding:84px 31px 0}
  h1{color:#4B7EE2;font-size:24px;font-weight:700}
  .sub{font-size:13px;font-weight:400;margin-top:20px;line-height:1.5}
  .fl{display:block;font-size:15px;font-weight:700;color:#000;margin-top:20px}
  .fld{height:42px;margin:10px 0;border-radius:15px;background:#fff;border:1px solid #E3E3E3;
      display:flex;align-items:center;padding:0 20px;font-size:13px;font-weight:300;color:#757575}
  .links{display:flex;justify-content:space-between;margin-top:8px;font-size:13px;color:#4B7EE2}
  .btn{height:50px;margin-top:24px;border-radius:20px;background:#4B7EE2;border:1px solid #0099EF;
      display:grid;place-items:center;color:#fff;font-size:14px;font-weight:700}
  .foot{margin-top:20px;font-size:13px;text-align:center;color:#000}
  .foot a{color:#4B7EE2;text-decoration:none}
  .foot div{margin-top:10px;color:#757575}
</style>
  <div class="pad">
    <h1>Selamat Datang</h1>
    <div class="sub">Gunakan akun anda untuk masuk ke aplikasi Kendali</div>
    ${kdField('Email', 'Email')}
    ${kdField('Password', '&bull; &bull; &bull; &bull; &bull; &bull; &bull; &bull;')}
    <div class="links"><span>Masuk dengan OTP</span><span>Lupa Password?</span></div>
    <div class="btn">Masuk</div>
    <div class="foot">
      <div>Belum punya akun? <a href="#">Daftar</a></div>
      <div>Email registrasi tidak terkirim? <a href="#">Kirim ulang</a></div>
    </div>
  </div>`);

const KD_BUTTONS = [
  ['event.png', 'Kegiatan'],
  ['memo.png', 'Nota Dinas'],
  ['invitation.png', 'Undangan'],
  ['assignment_letter.png', 'Surat Tugas'],
  ['attendance.png', 'Presensi'],
  ['assignment.png', 'Penugasan'],
  ['online_meeting.png', 'Rapat Daring'],
];

const KENDALI_HOME = html(`
<style>
  body{background:#fff;color:#000;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;display:flex;flex-direction:column}
  .hd{flex:none;background:#F3F7F8;border-bottom-left-radius:40px;padding:6px 19px 20px}
  .hd .top{display:flex;justify-content:flex-end}
  .hd .top .bell{position:relative;line-height:1}
  .hd .top .bell svg{display:block;width:28px;height:28px;stroke:#4B7EE2;fill:none;stroke-width:2;
      stroke-linecap:round;stroke-linejoin:round}
  .hd .top .bell i{position:absolute;top:-6px;right:-8px;background:#F44336;color:#fff;border-radius:8px;
      min-width:14px;height:14px;font-size:9px;font-style:normal;display:grid;place-items:center;padding:0 2px}
  .hd .me{display:flex;justify-content:space-between;align-items:flex-end;margin-top:8px}
  .hd .me .who span{display:block;font-size:18px;font-weight:700;line-height:1.25}
  .hd .me .who .hi{color:rgba(0,0,0,.54);font-weight:700}
  .hd .me .who .role{font-size:13px;font-weight:400;color:rgba(0,0,0,.87)}
  .hd .me .ava{width:50px;height:50px;border-radius:50%;overflow:hidden;flex:none}
  .hd .me .ava img{width:100%;height:100%;object-fit:cover;display:block}
  .search{padding:20px}
  .search .row{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid #E3E3E3}
  .search .row img{width:20px;display:block}
  .search .row span{flex:1;font-size:15px;color:#000}
  .grid{display:flex;flex-wrap:wrap;padding:0 6px}
  .grid .fb{width:25%;padding:10px;text-align:center}
  .grid .fb img{width:48px;display:block;margin:0 auto}
  .grid .fb span{display:block;font-size:12px;margin-top:10px;line-height:1.25;color:#000}
  .sect{display:flex;justify-content:space-between;align-items:center;padding:20px 20px 10px}
  .sect b{font-size:15px;font-weight:700}
  .sect span{font-size:12px;color:#4B7EE2}
  .kehadiran{border-top:1px solid #F0F0F0;margin-top:10px;padding:20px;text-align:center}
  .kehadiran b{display:block;font-size:15px;font-weight:700;text-align:left;margin-bottom:14px}
  .kehadiran img{width:108px;display:block;margin:6px auto}
  .kehadiran p{font-size:13px;color:rgba(0,0,0,.87);margin-top:8px}
</style>
  <div class="hd">
    <div class="top"><div class="bell">
      <svg viewBox="0 0 24 24"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>
      <i>3</i>
    </div></div>
    <div class="me">
      <div class="who">
        <span class="hi">Halo,</span>
        <span>Nama Pengguna</span>
        <span class="role">Jabatan</span>
      </div>
      <div class="ava"><img src="${data(`${KD}/user.png`)}" alt=""></div>
    </div>
  </div>
  <div class="search">
    <div class="row">
      <img src="${data(`${KD}/search_icon.png`)}" alt="">
      <span>Cari</span>
      <img src="${data(`${KD}/ScanBarcode.png`)}" alt="" style="width:20px">
    </div>
  </div>
  <div class="grid">
    ${KD_BUTTONS.map(([icon, label]) => `
      <div class="fb"><img src="${data(`${KD}/new_icon/${icon}`)}" alt=""><span>${label}</span></div>`).join('')}
  </div>
  <div class="sect"><b>Pengajuan Dokumen</b><span>Selengkapnya</span></div>
  <div class="kehadiran">
    <b>Kehadiran</b>
    <img src="${data(`${KD}/empty_attendance.png`)}" alt="">
    <p>Anda belum mengirim kehadiran</p>
  </div>`);

/* =========================================================================
   ars-ar-vr (Android, com.gaharitechnology.Ars)
   Layout: res/layout/activity_create_post.xml, activity_login.xml, activity_register_name.xml
   Theme: black background, white type
   ========================================================================= */

const ARS_CELLS = [
  ['Images', 'create_image'], ['Video', 'create_video'], ['Stopmotion', 'create_stopmotion'],
  ['AR Image', 'create_arimage'], ['Virtual Reality', 'create_vr'], ['Slideshow', 'create_slideshow'],
  ['Text', 'create_text'],
];

const ARS_POST = html(`
<style>
  body{background:#000;color:#fff;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif}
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
</style>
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
  </div>`);

const arsShell = (content) => html(`
<style>
  body{background:#000;color:#fff;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;position:relative}
  .bar{height:44px;background:#000;display:flex;align-items:center;padding-left:8px}
  .bar img{width:44px;height:44px;display:block}
  .body{position:absolute;top:44px;left:0;right:0;bottom:0;padding:0 21px}
  h1{font-size:18px;font-weight:700;margin-top:21px;line-height:1.3}
  .fl{display:block;font-size:12px;font-weight:400;margin-top:21px;color:#fff}
  .fld{height:34px;margin-top:5px;border:1px solid #808080;display:flex;align-items:center;padding:0 13px;
      font-size:12px;color:#9E9E9E}
  .fb{display:flex;align-items:center;gap:8px;margin-top:13px;font-size:12px;letter-spacing:.05em}
  .fb img{width:21px;height:21px;display:block}
  .forgot{margin:13px 0 0 29px;display:inline-block;font-size:12px;border-bottom:1px solid #fff;padding-bottom:1px}
  .next{position:absolute;right:21px;bottom:21px;width:54px;height:54px}
  .next img{width:54px;height:54px;display:block}
  .priv{position:absolute;left:21px;bottom:21px;font-size:9px;line-height:1.5;color:#fff}
  .priv a{color:#fff;text-decoration:underline}
</style>
  <div class="bar"><img src="${dataW(`${ARS}/navbar_back_w.webp`)}" alt="Back"></div>
  <div class="body">${content}</div>`);

const ARS_LOGIN = arsShell(`
  <h1>Welcome back!</h1>
  <label class="fl">Email or username</label>
  <div class="fld">Insert email or username</div>
  <label class="fl">Password</label>
  <div class="fld">Insert password</div>
  <div class="fb"><img src="${dataW(`${ARS}/logo_fb.webp`)}" alt="">Continue with Facebook</div>
  <div class="forgot">Forgot Password?</div>
  <div class="priv">by continuing, you agree to our<br><a href="#">Privacy Policy</a> and <a href="#">Terms of Use</a></div>
  <div class="next"><img src="${dataW(`${ARS}/button_next.webp`)}" alt=""></div>`);

const ARS_REGISTER = arsShell(`
  <h1>Hi! What's your name?</h1>
  <label class="fl">Full name</label>
  <div class="fld">Insert full name</div>
  <div class="fb"><img src="${dataW(`${ARS}/logo_fb.webp`)}" alt="">Continue with Facebook</div>
  <div class="priv">by continuing, you agree to our<br><a href="#">Privacy Policy</a> and <a href="#">Terms of Use</a></div>
  <div class="next"><img src="${dataW(`${ARS}/button_next.webp`)}" alt=""></div>`);

/* Beranda: activity_home_second.xml (fragment_featured_home) + custom_tab.xml
   + menu/bottom_navigation_home.xml, HomeActivity.customTab(). Feed photo is an
   Unsplash architecture stock image, not an app asset. */
const ARS_ARCH = '/tmp/ars-arch';

const ARS_HOME = html(`
<style>
  body{background:#000;color:#111;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif}
  .feed{position:absolute;inset:0 0 49px 0;background:#fff;overflow:hidden}
  .cover{width:100%;height:472px;object-fit:cover;display:block;background:#1a1a1a}
  .toolbar{position:absolute;top:0;left:0;right:0;height:87px;z-index:3;color:#fff;
      background:linear-gradient(180deg,rgba(0,0,0,.42),rgba(0,0,0,0));display:flex;align-items:flex-end;
      padding:0 0 10px}
  .tabs{flex:1;display:flex;gap:24px;justify-content:center;font-size:12px;letter-spacing:.07em;
      text-transform:uppercase}
  .tabs b{position:relative;font-weight:400;color:rgba(255,255,255,.66);padding-top:10px}
  .tabs b.on{color:#fff}
  .tabs b.on::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;background:#fff}
  .menu{display:flex;align-items:center;gap:4px;padding-right:4px}
  .menu img{height:26px;width:auto;display:block}
  .info{padding:12px 16px 0;color:#111}
  .row{display:flex;align-items:center;gap:10px}
  .ava{width:36px;height:36px;border-radius:50%;background:#2b2b2b;color:#fff;display:grid;
      place-items:center;font-size:15px;flex:none}
  .user{font-size:15px;line-height:1.2}
  .user img{width:14px;height:14px;margin-left:5px;vertical-align:-2px}
  .time{font-size:11px;color:#777;margin-top:3px}
  .cap{margin-top:10px;font-size:13px;line-height:1.5;color:#222}
  .cap b{font-weight:600}
  .bar{display:flex;align-items:center;padding:4px 8px 0;gap:0}
  .bar img{width:38px;height:38px;display:block}
  .bar img.act{filter:invert(1) brightness(.35)}
  .claps{display:flex;align-items:center;gap:6px;margin-right:auto;padding-left:8px}
  .claps .c{width:22px;height:22px;border-radius:50%;background:#111;color:#fff;display:grid;
      place-items:center;font-size:10px}
  .claps span{font-size:12px;color:#444}
  .next-card{margin-top:6px;border-top:1px solid #eee}
  .next-card .row{padding:10px 16px}
  .next-card .pic{width:100%;height:250px;object-fit:cover;display:block;background:#1a1a1a}
  .nav{position:absolute;left:0;right:0;bottom:0;height:49px;background:#000;display:flex}
  .nav div{flex:1;text-align:center}
  .nav img{width:32px;height:32px;display:block;margin:6px auto 0;object-fit:contain}
  .nav span{display:block;font-size:10px;line-height:12px;color:#575757;margin-top:-2px}
  .nav .on span{color:#fff}
</style>
  <div class="feed">
    <img class="cover" src="${dataJ(`${ARS_ARCH}/1487958449943-2429e8be8625.jpg`)}" alt="Architecture">
    <div class="toolbar">
      <div class="tabs"><b class="on">Photography</b><b>AR</b><b>Stopmotion</b><b>VR</b></div>
      <div class="menu">
        <img src="${dataW(`${ARS}/home_search.webp`)}" alt="Search">
        <img src="${dataW(`${ARS}/home_burger.webp`)}" alt="Menu">
      </div>
    </div>
    <div class="info">
      <div class="row">
        <div class="ava">J</div>
        <div>
          <div class="user">Joseph<img src="${data(`${ARS}/verified_badge.png`)}" alt="Verified"></div>
          <div class="time">2 hours ago</div>
        </div>
      </div>
      <p class="cap"><b>joseph</b> Concrete, light and shadow. Shot on the way home.</p>
      <div class="bar">
        <div class="claps"><i class="c">J</i><span>128 claps</span></div>
        <img class="act" src="${dataW(`${ARS}/post_save.webp`)}" alt="Save">
        <img class="act" src="${dataW(`${ARS}/post_repost.webp`)}" alt="Repost">
        <img src="${dataW(`${ARS}/button_clap.webp`)}" alt="Clap">
      </div>
    </div>
    <div class="next-card">
      <div class="row">
        <div class="ava">A</div>
        <div>
          <div class="user">Arsitek</div>
          <div class="time">5 hours ago</div>
        </div>
      </div>
      <img class="pic" src="${dataJ(`${ARS_ARCH}/1486406146926-c627a92ad1ab.jpg`)}" alt="Architecture">
    </div>
  </div>
  <div class="nav">
    <div class="on"><img src="${dataW(`${ARS}/navbar_featured_active.webp`)}" alt=""><span>Featured</span></div>
    <div><img src="${dataW(`${ARS}/navbar_search_inactive.webp`)}" alt=""><span>Search</span></div>
    <div><img src="${dataW(`${ARS}/navbar_profile_inactive.webp`)}" alt=""><span>You</span></div>
    <div><img src="${dataW(`${ARS}/navbar_premium_inactive.webp`)}" alt=""><span>Creator</span></div>
  </div>`);

/* =========================================================================
   my-nissan-car (Android, com.dycode.mynissancar)
   Layout: res/layout/{app_bar_dashboard,fragment_home,activity_login,activity_login_register}.xml
   Colours: res/values/colors.xml
   ========================================================================= */

const nisCard = (cls, icon, title, sub) => `
  <div class="card ${cls}">
    <img src="${data(`${NIS}/${icon}`)}" alt="">
    <div class="t"><b>${title}</b><span>${sub}</span></div>
  </div>`;

const NISSAN_HOME = html(`
<style>
  body{background:#A0041F;color:#141211;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif}
  .bar{height:56px;display:flex;align-items:center;padding-left:0;background:#fff}
  .bar img{width:56px;height:56px;object-fit:contain;display:block}
  .grid{padding:16px;display:flex;flex-direction:column;gap:8px}
  .tabs{position:absolute;left:0;right:0;bottom:0;height:56px;background:#fff;display:flex;
      border-top:1px solid #E3E3E3}
  .tabs div{flex:1;display:grid;place-items:center;position:relative}
  .tabs img{width:32px;height:32px;object-fit:contain;display:block;opacity:.55}
  .tabs .on img{opacity:1}
  .tabs .badge{position:absolute;top:8px;right:26px;background:#C71633;color:#fff;font-size:9px;
      min-width:14px;height:14px;border-radius:7px;display:grid;place-items:center;padding:0 2px}
  .row{display:flex;gap:8px}
  .card{height:96px;border-radius:0;display:flex;align-items:center;padding:8px 12px;gap:12px;overflow:hidden}
  .card img{width:32px;flex:none;display:block}
  .card .t{min-width:0}
  .card b{display:block;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;line-height:1.3}
  .card span{display:block;font-size:11px;margin-top:3px;line-height:1.3}
  .w19{flex:1.9}.w11{flex:1.1}
  .red{background:#C41933;color:#fff}
  .white{background:#fff;color:#141211}
  .white img{filter:none}
  .red img{filter:brightness(0) invert(1)}
  .era{padding:0;justify-content:center}
  .era img{width:100%;height:100%;object-fit:cover;filter:none}
</style>
  <div class="bar"><img src="${data(`${NIS}/ic_navbar_menu.png`)}" alt="Menu"></div>
  <div class="grid">
    <div class="row">
      ${nisCard('red w19', 'ic_dashboard_my_garage.png', 'My Garage', 'Kendaraan Saya')}
      ${nisCard('white w11', 'ic_dashboard_vehicles_line_up.png', 'Vehicles Line Up', 'Model Mobil Nissan')}
    </div>
    <div class="row">
      ${nisCard('white w11', 'ic_dashboard_location.png', 'Service Location', 'Bengkel Resmi Terdekat')}
      ${nisCard('red w19', 'ic_dashboard_booking_service.png', 'Booking Service', 'Location Service')}
    </div>
    <div class="row">
      ${nisCard('white w11', 'ic_dashboard_location.png', 'Dealer Location', 'Dealer Resmi Terdekat')}
      ${nisCard('red w19', 'ic_dashboard_spareparts_accessories.png', 'Order Spareparts &amp; Accessories', 'Find Spareparts')}
    </div>
    <div class="row">
      ${nisCard('red w11', 'ic_dashboard_book_a_testdrive.png', 'Booking Test Drive', 'Feel the spin')}
      <div class="card white w19 era"><img src="${data(`${NIS}/img_dashboard_era_24.png`)}" alt="Nissan"></div>
    </div>
  </div>
  <div class="tabs">
    <div class="on"><img src="${data(`${NIS}/ic_home.png`)}" alt="Home"></div>
    <div><img src="${data(`${NIS}/ic_botmenu_setting.png`)}" alt="Setting"></div>
    <div><img src="${data(`${NIS}/ic_botmenu_emergency.png`)}" alt="Emergency"></div>
    <div><img src="${data(`${NIS}/ic_botmenu_book.png`)}" alt="Book"></div>
    <div><img src="${data(`${NIS}/ic_botmenu_notification.png`)}" alt="Notification"><span class="badge">5</span></div>
  </div>`);

const NISSAN_BOOKING = html(`
<style>
  body{background:#fff;color:#141211;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;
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
</style>
  <div class="bar">
    <div class="back"><img src="${data(`${NIS}/ic_navbar_arrow_back.png`)}" alt="Back"></div>
    <b>Booking Service</b>
  </div>
  <div class="sect">My Booking</div>
  <div class="list">
    <div class="item">
      <div class="left"><b>X-TRAIL 2015</b><span>Service 10.000 KM</span></div>
      <div class="right"><span style="color:#141211">20 Des 2015</span><span class="status">Confirmed</span></div>
    </div>
    <div class="item">
      <div class="left"><b>GRAND LIVINA 2018</b><span>Service 20.000 KM</span></div>
      <div class="right"><span style="color:#141211">4 Jan 2016</span><span class="status">Confirmed</span></div>
    </div>
  </div>
  <div class="add">ADD BOOKING FOR SERVICE</div>`);

const NISSAN_LOGIN = html(`
<style>
  body{background:#C71633;color:#fff;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;
       display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px}
  .logo{width:220px;display:block;margin-bottom:8px}
  .fld{width:100%;max-width:340px;height:48px;border:1px solid rgba(255,255,255,.7);border-radius:2px;
      display:flex;align-items:center;padding:0 14px;font-size:13px;color:rgba(255,255,255,.7);margin-top:16px}
  .forgot{width:100%;max-width:340px;text-align:right;font-size:12px;margin-top:10px}
  .forgot span{border-bottom:1px solid #fff;padding-bottom:1px}
  .btn{width:100%;max-width:340px;height:46px;margin-top:24px;border:1px solid #fff;background:transparent;
      display:grid;place-items:center;color:#fff;font-size:14px;letter-spacing:.04em}
  .or{width:100%;max-width:340px;display:flex;align-items:center;gap:8px;margin-top:20px;font-size:12px}
  .or i{flex:1;height:1px;background:#fff;display:block}
  .socials{display:flex;gap:12px;margin-top:14px}
  .socials img{width:44px;height:44px;display:block}
</style>
  <img class="logo" src="${data(`${NIS}/img_login_01.png`)}" alt="Nissan">
  <div class="fld">Email</div>
  <div class="fld">Password</div>
  <div class="forgot"><span>Forgot Password?</span></div>
  <div class="btn">Log in</div>
  <div class="or"><i></i>OR<i></i></div>
  <div class="socials">
    <img src="${data(`${NIS}/btn_img_login_facebook.png`)}" alt="Facebook">
    <img src="${data(`${NIS}/btn_img_login_google.png`)}" alt="Google">
  </div>`);

/* =========================================================================
   astrnt-video-interview (Android, co.astrnt.androidqa — the real ASTRNT app)
   Layout: res/layout/{activity_enter_code,activity_section_video_info,
           activity_section_mcq_test,item_mcq_answer,view_section_time}.xml
   Colours: res/values/colors.xml (primary #564FDB, prep #6472C7, timer #7C9A76)
   Font: res/font/open_sans_{regular,bold}.ttf
   ========================================================================= */

const AS = '/Volumes/Data Farid/android-qna/app/src/main/res';
const asWebp = (rel) => `data:image/webp;base64,${fs.readFileSync(`${AS}/${rel}`).toString('base64')}`;
const asFont = (rel) => `data:font/ttf;base64,${fs.readFileSync(`${AS}/${rel}`).toString('base64')}`;
const AS_FONT = `
  @font-face{font-family:'Open Sans';font-weight:400;
    src:url("${asFont('font/open_sans_regular.ttf')}") format('truetype')}
  @font-face{font-family:'Open Sans';font-weight:700;
    src:url("${asFont('font/open_sans_bold.ttf')}") format('truetype')}`;

const astrnt = (css, body) => html(`<style>${AS_FONT}
  body{background:#fff;color:#333;font-family:'Open Sans',${FONT};position:relative}
  ${css}
</style>${body}`);

const AS_TOOLBAR = `
  <div class="toolbar"><span>Assessment &amp; Interview</span></div>`;

const ASTRNT_CODE = astrnt(`
  body{background:#564FDB;color:#fff}
  .logo{position:absolute;top:32px;left:50%;transform:translateX(-50%);width:75px;height:75px;
      border-radius:50%;display:block}
  .mid{position:absolute;top:50%;left:32px;right:32px;transform:translateY(-50%);
      display:flex;flex-direction:column;align-items:stretch}
  .fld{border-bottom:1px solid #fff;padding:8px 0 10px;font-size:32px;line-height:1.2;
      font-weight:400;color:#fff;min-height:48px;display:flex;align-items:flex-end}
  .fld i{font-style:normal;font-size:16px;font-weight:400;opacity:1}
  .submit{align-self:center;margin-top:24px;height:42px;padding:0 32px;border-radius:50px;
      background:#fff;color:#564FDB;font-size:18px;border:none;display:grid;place-items:center}
  .help{align-self:center;margin-top:24px;font-size:16px;color:#fff}
  .copy{position:absolute;bottom:32px;left:0;right:0;text-align:center;font-size:12px;color:#fff}
  .ver{position:absolute;bottom:8px;left:0;right:0;text-align:center;font-size:12px;color:#fff}
`, `
  <img class="logo" src="${asWebp('mipmap-xxhdpi/ic_launcher_light_round.webp')}" alt="ASTRNT">
  <div class="mid">
    <div class="fld"><i>Enter Code</i></div>
    <div class="submit">Submit</div>
    <div class="help">Having Problems?</div>
  </div>
  <div class="copy">Astronaut Technologies, Copyright 2025</div>
  <div class="ver">11.9.0</div>`);

const ASTRNT_SECTION = astrnt(`
  .toolbar{height:56px;background:#564FDB;display:flex;align-items:center;padding:0 16px;
      color:#fff;font-size:20px;font-weight:700;box-shadow:0 2px 4px rgba(0,0,0,.2)}
  .prep{background:#6472C7;color:#fff;text-align:center;text-transform:uppercase;
      font-size:16px;letter-spacing:.02em;padding:16px 0}
  .body{padding:0 16px}
  .idx{margin-top:24px;font-size:16px;font-weight:700;text-transform:uppercase}
  .idx span{font-weight:400}
  h1{font-size:32px;font-weight:700;line-height:1.15;margin:6px 0 8px}
  .card{display:flex;background:#fff;border-radius:6px;margin-top:16px;overflow:hidden;
      box-shadow:0 1px 2px rgba(0,0,0,.16),0 2px 3px rgba(0,0,0,.08)}
  .card .ico{width:72px;flex:none;background:#F5F5F5;display:grid;place-items:center}
  .card .ico img{width:40px;height:40px;display:block;object-fit:contain}
  .card .txt{flex:1;padding:8px 16px 16px}
  .card .num{font-size:32px;font-weight:700;line-height:1.2}
  .card .lb{font-size:12px;text-transform:uppercase;line-height:1.4}
  .card .ttl{font-size:16px;line-height:1.3}
  .card .val{margin-top:8px;font-size:22px;font-weight:700}
  .instr .hd{display:flex;align-items:center;gap:8px;background:#F5F5F5;padding:16px}
  .instr .hd img{width:24px;height:24px;display:block}
  .instr .hd b{font-size:16px;text-transform:uppercase}
  .instr p{font-size:16px;line-height:1.5;padding:0 16px 16px}
  .bottom{position:absolute;left:0;right:0;bottom:0;background:#fff;padding:16px;text-align:center}
  .start{display:inline-block;height:44px;line-height:42px;padding:0 24px;border-radius:50px;
      background:#564FDB;color:#fff;font-size:16px;border:none}
`, `
  ${AS_TOOLBAR}
  <div class="prep">Section starts in 00:01:42</div>
  <div class="body">
    <div class="idx">Section 1 <span>of 7</span></div>
    <h1>About Yourself</h1>
    <div class="card">
      <div class="ico"><img src="${asWebp('drawable-xxhdpi/ic_video.webp')}" alt=""></div>
      <div class="txt"><div class="num">4</div><div class="lb">Video Questions</div></div>
    </div>
    <div class="card">
      <div class="ico"><img src="${asWebp('drawable-xxhdpi/ic_timer.webp')}" alt=""></div>
      <div class="txt"><div class="ttl">Overall time to complete</div>
        <div class="val">4 Minutes</div></div>
    </div>
    <div class="card instr" style="display:block">
      <div class="hd"><img src="${asWebp('drawable-xxhdpi/ic_video_black.webp')}" alt=""><b>Instruction</b></div>
      <p>In this section, we'd like to ask about yourself, your interest, your dreams,
         and the kind of work you like doing.</p>
    </div>
  </div>
  <div class="bottom"><div class="start">Start Section</div></div>`);

const AS_OPTION = (letter, text, on = false) => `
  <div class="opt">
    <span class="letter${on ? ' on' : ''}">${letter}</span>
    <span class="txt${on ? ' on' : ''}">${text}</span>
  </div>`;

const ASTRNT_MCQ = astrnt(`
  .toolbar{height:56px;background:#564FDB;display:flex;align-items:center;padding:0 16px;
      color:#fff;font-size:20px;font-weight:700;box-shadow:0 2px 4px rgba(0,0,0,.2);position:relative}
  .toolbar svg{position:absolute;right:16px;top:16px;width:24px;height:24px;stroke:#fff;fill:none;
      stroke-width:2;stroke-linecap:round}
  .time{background:#7C9A76;display:flex;align-items:center;padding:8px 16px;color:#fff}
  .time b{font-size:16px;text-transform:uppercase}
  .time b span{font-weight:400}
  .time .clock{margin-left:auto;display:flex;align-items:center;gap:8px;font-size:18px;font-weight:700}
  .time .clock img{width:24px;height:24px;display:block}
  .body{padding:16px}
  .body p{font-size:16px;line-height:1.55;color:#333}
  .q2{font-size:16px;margin-top:16px;color:#333}
  .hint{font-size:14px;color:#828282;margin-top:4px}
  .save{margin:32px auto 0;display:block;width:max-content;height:44px;line-height:42px;padding:0 24px;border-radius:50px;
      background:#fff;border:1px solid #564FDB;color:#564FDB;font-size:16px;text-align:center}
  .opt{display:flex;align-items:flex-start;gap:16px;margin-top:16px}
  .letter{width:32px;height:32px;border-radius:50%;border:1px solid #564FDB;flex:none;
      display:grid;place-items:center;font-size:16px;color:#333;box-sizing:border-box}
  .letter.on{background:#564FDB;color:#fff}
  .opt .txt{font-size:16px;line-height:32px;color:#333}
  .opt .txt.on{color:#564FDB}
`, `
  ${AS_TOOLBAR.replace('</div>', `
    <svg viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></div>`)}
  <div class="time">
    <b>Section 6 <span>of 7</span></b>
    <span class="clock"><img src="${asWebp('drawable-xxhdpi/ic_time_white.webp')}" alt="">00:16:42</span>
  </div>
  <div class="body">
    <p>In each of the questions, you will be presented with a statement about a personal
       attribute. You are asked to consider the extent to which the statement is relevant to you.</p>
    <div class="q2">Which Competencies you are good at?</div>
    <div class="hint">Select one or more correct answers</div>
    ${AS_OPTION('A', 'Communication skills')}
    ${AS_OPTION('B', 'Team work', true)}
    ${AS_OPTION('C', 'People skills', true)}
    ${AS_OPTION('D', 'Planning')}
    ${AS_OPTION('E', 'Decision making')}
    <div class="save">Save Answer</div>
  </div>`);

const ASTRNT_RECORD = astrnt(`
  body{background:#000}
  .cam{position:absolute;inset:0}
  .cam img{width:100%;height:100%;object-fit:cover;object-position:50% 30%}
  .top{position:absolute;top:0;left:0;right:0;background:rgba(51,51,51,.78);padding:16px 16px 14px}
  .rec{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:700;letter-spacing:1.4px;color:#fff}
  .dot{width:8px;height:8px;border-radius:50%;background:#F05252}
  .q{margin-top:7px;font-size:13px;line-height:18px;color:#fff}
  .bottom{position:absolute;bottom:0;left:0;right:0;background:rgba(51,51,51,.7);padding:20px 0 44px;
    display:flex;justify-content:center}
  .finish{width:72px;height:72px;border-radius:50%;background:#E53E3E;border:3px solid rgba(255,255,255,.85);
    display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;letter-spacing:.6px;color:#fff}
`, `
  <div class="cam"><img src="${dataJ('/tmp/faces/7681110.jpg')}" alt=""></div>
  <div class="top">
    <div class="rec"><span class="dot"></span>RECORDING</div>
    <div class="q">What do you want to learn in the next 2 years? Why?</div>
  </div>
  <div class="bottom"><div class="finish">FINISH</div></div>`);

/* =========================================================================
   seo-pulse — real data model from /Users/farid/seo-pulse
   api/app/main.py: GET /metrics -> [{day, source: ga4|gsc, clicks, impressions}]
   GET /summaries/latest -> {text}; web/src/pages/index.astro renders the
   summary above the table. Desktop layout is illustrative (app has no CSS).
   ========================================================================= */

const seoHtml = (body) => `<!doctype html><html><head><meta charset="utf-8"><style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{width:1280px;height:800px;overflow:hidden;display:flex;background:#F8FAFC;
       color:#0F172A;font-family:${FONT};-webkit-font-smoothing:antialiased}
  aside{width:216px;flex:none;background:#0F172A;color:#fff;display:flex;flex-direction:column;padding:22px 16px}
  .brand{display:flex;align-items:center;gap:10px;padding:0 6px 26px}
  .mark{width:32px;height:32px;border-radius:9px;background:#14B8A6;display:grid;place-items:center;
        font-size:14px;font-weight:800;color:#06201D}
  .brand b{font-size:16px;font-weight:700;letter-spacing:.2px}
  .nav{display:flex;flex-direction:column;gap:3px}
  .nav a{display:flex;align-items:center;gap:10px;height:40px;padding:0 12px;border-radius:8px;
         font-size:13.5px;font-weight:500;color:#94A3B8;text-decoration:none}
  .nav a.on{background:#1E293B;color:#fff;font-weight:600}
  .nav i{width:7px;height:7px;border-radius:2px;background:currentColor;opacity:.65}
  .side-foot{margin-top:auto;font-size:12px;color:#64748B;line-height:18px;padding:0 6px}
  main{flex:1;min-width:0;display:flex;flex-direction:column}
  header{height:76px;flex:none;display:flex;align-items:center;gap:14px;padding:0 30px;
         background:#fff;border-bottom:1px solid #E2E8F0}
  h1{font-size:20px;font-weight:700;letter-spacing:-.2px}
  .sub{font-size:13px;color:#64748B;margin-top:2px}
  .range{margin-left:auto;display:flex;align-items:center;gap:8px;height:38px;padding:0 14px;
         border:1px solid #E2E8F0;border-radius:8px;font-size:13px;font-weight:600;color:#334155;background:#fff}
  .content{padding:26px 30px;display:flex;flex-direction:column;gap:20px;min-height:0}
  .kpis{display:flex;gap:16px}
  .kpi{flex:1;background:#fff;border:1px solid #E2E8F0;border-radius:12px;padding:16px 18px}
  .kpi .l{font-size:12.5px;font-weight:600;color:#64748B;text-transform:uppercase;letter-spacing:.5px}
  .kpi .v{font-size:28px;font-weight:700;margin-top:8px;font-variant-numeric:tabular-nums}
  .kpi .d{font-size:12.5px;font-weight:600;margin-top:6px;color:#047857}
  .kpi .d.down{color:#B91C1C}
  .card{background:#fff;border:1px solid #E2E8F0;border-radius:12px;overflow:hidden}
  .card-h{display:flex;align-items:baseline;padding:16px 20px;border-bottom:1px solid #F1F5F9}
  .card-h b{font-size:15px;font-weight:700}
  .card-h span{margin-left:auto;font-size:12.5px;color:#64748B}
  table{width:100%;border-collapse:collapse}
  th{text-align:left;font-size:12px;font-weight:600;color:#64748B;text-transform:uppercase;
     letter-spacing:.4px;padding:11px 20px;background:#F8FAFC;border-bottom:1px solid #E2E8F0}
  td{padding:11px 20px;font-size:13.5px;border-bottom:1px solid #F1F5F9;font-variant-numeric:tabular-nums}
  tr:last-child td{border-bottom:0}
  .src{display:inline-flex;align-items:center;height:22px;padding:0 9px;border-radius:999px;
       font-size:11.5px;font-weight:700;letter-spacing:.3px}
  .src.ga4{background:#EEF2FF;color:#4338CA}
  .src.gsc{background:#ECFDF5;color:#047857}
  .num{text-align:right}
  .quote{position:relative;padding:24px 26px;font-size:15px;line-height:1.75;color:#1E293B}
  .quote ul{margin:14px 0 0 18px;display:flex;flex-direction:column;gap:9px}
  .quote li{padding-left:2px}
  .meta{display:flex;align-items:center;gap:8px;padding:14px 20px;border-top:1px solid #F1F5F9;
        font-size:12.5px;color:#64748B}
  .dot{width:7px;height:7px;border-radius:50%;background:#14B8A6}
  .two{display:flex;gap:20px;align-items:flex-start}
  .two .card{flex:1}
  .chart{padding:18px 20px 14px}
  .legend{display:flex;gap:18px;padding:0 20px 16px;font-size:12.5px;color:#475569}
  .legend i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;vertical-align:-1px}
</style></head><body>${body}</body></html>`;

const seoShell = (title, sub, active, content) => seoHtml(`
  <aside>
    <div class="brand"><span class="mark">SP</span><b>SEO Pulse</b></div>
    <nav class="nav">
      <a href="#"${active === 'Overview' ? ' class="on"' : ''}><i></i>Overview</a>
      <a href="#"${active === 'Metrics' ? ' class="on"' : ''}><i></i>Metrics</a>
      <a href="#"${active === 'Summaries' ? ' class="on"' : ''}><i></i>Summaries</a>
      <a href="#"><i></i>Sources</a>
      <a href="#"><i></i>Settings</a>
    </nav>
    <div class="side-foot">Astro · FastAPI<br>PostgreSQL · n8n</div>
  </aside>
  <main>
    <header>
      <div><h1>${title}</h1><div class="sub">${sub}</div></div>
      <div class="range">Last 14 days &#9662;</div>
    </header>
    <div class="content">${content}</div>
  </main>`);

const SEO_ROWS = [
  ['2026-12-08', 'gsc', 1204, 42880],
  ['2026-12-08', 'ga4', 842, 6214],
  ['2026-12-07', 'gsc', 1118, 40112],
  ['2026-12-07', 'ga4', 764, 5908],
  ['2026-12-06', 'gsc', 968, 36740],
  ['2026-12-06', 'ga4', 691, 5402],
  ['2026-12-05', 'gsc', 1042, 38265],
  ['2026-12-05', 'ga4', 726, 5617],
];
const seoRow = ([day, src, clicks, imp]) => `<tr>
  <td>${day}</td>
  <td><span class="src ${src}">${src.toUpperCase()}</span></td>
  <td class="num">${clicks.toLocaleString('en-US')}</td>
  <td class="num">${imp.toLocaleString('en-US')}</td></tr>`;

const SEO_METRICS = seoShell('Metrics', 'Daily clicks and impressions from Search Console and Analytics', 'Metrics', `
  <div class="kpis">
    <div class="kpi"><div class="l">Clicks</div><div class="v">7,355</div><div class="d">+3.4% vs previous</div></div>
    <div class="kpi"><div class="l">Impressions</div><div class="v">172,838</div><div class="d">+5.1% vs previous</div></div>
    <div class="kpi"><div class="l">Click-through rate</div><div class="v">4.26%</div><div class="d down">-0.1 pt</div></div>
    <div class="kpi"><div class="l">Sources</div><div class="v">2</div><div class="d">GA4 and GSC</div></div>
  </div>
  <div class="card">
    <div class="card-h"><b>Recent metrics</b><span>GET /api/metrics · latest 60 rows</span></div>
    <table>
      <thead><tr><th>Day</th><th>Source</th><th class="num">Clicks</th><th class="num">Impressions</th></tr></thead>
      <tbody>${SEO_ROWS.map(seoRow).join('')}</tbody>
    </table>
  </div>`);

const SEO_SUMMARY = seoShell('Daily summary', 'Written by the n8n workflow through an OpenAI-compatible endpoint', 'Summaries', `
  <div class="two">
    <div class="card">
      <div class="card-h"><b>AI summary &middot; 8 Dec 2026</b><span>GET /api/summaries/latest</span></div>
      <div class="quote">
        Search Console traffic held steady while Analytics clicks slipped for a third day.
        <ul>
          <li>Search Console clicks rose <b>7.7%</b> week over week, led by the docs pages.</li>
          <li>Analytics clicks fell <b>4.2%</b>; the drop starts two days after the pricing page rewrite.</li>
          <li>Impressions are up <b>5.1%</b>, so the CTR dip points at titles and snippets, not rankings.</li>
        </ul>
      </div>
      <div class="meta"><span class="dot"></span>Generated 07:00 WIB by the daily-summary workflow &middot; saved with a token-protected POST</div>
    </div>
    <div class="card" style="max-width:360px">
      <div class="card-h"><b>Headline numbers</b></div>
      <table><tbody>
        <tr><td>Clicks</td><td class="num">7,355</td></tr>
        <tr><td>Impressions</td><td class="num">172,838</td></tr>
        <tr><td>CTR</td><td class="num">4.26%</td></tr>
        <tr><td>Summary length</td><td class="num">3 points</td></tr>
        <tr><td>Model</td><td class="num">configurable</td></tr>
      </tbody></table>
    </div>
  </div>`);

const SEO_DAYS = ['25 Nov', '26', '27', '28', '29', '30', '1 Dec', '2', '3', '4', '5', '6', '7', '8'];
const SEO_CLICKS = [612, 598, 635, 704, 688, 731, 762, 748, 801, 812, 1018, 1146, 996, 1204];
const SEO_IMPS = [24800, 24100, 25900, 28100, 27400, 29600, 31000, 30400, 32500, 33100, 38900, 41200, 38400, 42880];
const seoLine = (vals, w, h, min, max) => vals.map((v, i) => {
  const x = (i / (vals.length - 1)) * w;
  const y = h - ((v - min) / (max - min)) * h;
  return `${x.toFixed(1)},${y.toFixed(1)}`;
}).join(' ');
const SEO_CW = 960, SEO_CH = 280;
const SEO_CLICKPTS = seoLine(SEO_CLICKS, SEO_CW, SEO_CH, 550, 1250);
const SEO_IMPPTS = seoLine(SEO_IMPS, SEO_CW, SEO_CH, 22000, 44000);

const SEO_TREND = seoShell('Metric trend', 'Clicks and impressions over the last 14 days', 'Metrics', `
  <div class="kpis">
    <div class="kpi"><div class="l">Clicks</div><div class="v">11,455</div><div class="d">+18.6% vs previous</div></div>
    <div class="kpi"><div class="l">Impressions</div><div class="v">448,280</div><div class="d">+12.4% vs previous</div></div>
    <div class="kpi"><div class="l">Best day</div><div class="v">8 Dec</div><div class="d">1,204 clicks</div></div>
  </div>
  <div class="card">
    <div class="card-h"><b>Traffic trend</b><span>GET /api/metrics · grouped by day</span></div>
    <div class="chart">
      <svg width="${SEO_CW}" height="${SEO_CH + 34}" viewBox="0 0 ${SEO_CW} ${SEO_CH + 34}" fill="none">
        <g stroke="#F1F5F9" stroke-width="1">
          ${[0, 1, 2, 3].map((i) => `<line x1="0" y1="${(SEO_CH / 3) * i}" x2="${SEO_CW}" y2="${(SEO_CH / 3) * i}"/>`).join('')}
        </g>
        <polygon points="0,${SEO_CH} ${SEO_IMPPTS} ${SEO_CW},${SEO_CH}" fill="#14B8A6" fill-opacity=".10"/>
        <polyline points="${SEO_IMPPTS}" stroke="#14B8A6" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <polyline points="${SEO_CLICKPTS}" stroke="#4F46E5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <g font-family="${FONT}" font-size="11.5" fill="#94A3B8">
          ${SEO_DAYS.map((d, i) => `<text x="${(i / (SEO_DAYS.length - 1)) * SEO_CW}" y="${SEO_CH + 24}" text-anchor="${i === 0 ? 'start' : i === SEO_DAYS.length - 1 ? 'end' : 'middle'}">${d}</text>`).join('')}
        </g>
      </svg>
    </div>
    <div class="legend">
      <span><i style="background:#4F46E5"></i>Clicks (left scale)</span>
      <span><i style="background:#14B8A6"></i>Impressions (right scale)</span>
    </div>
  </div>`);

const ARS_FEED = html(`
<style>
  body{background:#fff;color:#111;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif}
  .feed{position:absolute;inset:0 0 49px 0;overflow:hidden;background:#fff}
  /* ---- app bar: fragment_search_ar tabs + home search/burger ---- */
  .appbar{height:44px;display:flex;align-items:center;padding:0 12px 0 14px;border-bottom:1px solid #EFEFEF;background:#fff}
  .tabs{flex:1;display:flex;gap:18px;font-size:11px;letter-spacing:.07em;text-transform:uppercase;color:#9A9A9A}
  .tabs b{font-weight:400}
  .tabs b.on{color:#111;font-weight:600}
  .icons{display:flex;align-items:center;gap:2px}
  .icons img{width:26px;height:26px;display:block;filter:invert(1) brightness(.15)}
  /* ---- post ---- */
  .post{padding:0 10px;border-bottom:1px solid #F2F2F2}
  .ph{height:36px;display:flex;align-items:center;gap:8px}
  .ava{width:26px;height:26px;border-radius:6px;display:grid;place-items:center;font-size:11px;font-weight:700;
       color:#fff;flex:none}
  .who{flex:1;min-width:0}
  .who b{font-size:11.5px;letter-spacing:.04em;font-weight:700}
  .who b img{width:11px;height:11px;margin-left:3px;vertical-align:-1px}
  .who span{display:block;font-size:9.5px;color:#8C8C8C;margin-top:1px}
  .ph .m{display:flex;align-items:center;gap:1px}
  .ph .m img{width:24px;height:24px;display:block;filter:invert(1) brightness(.15)}
  .media{position:relative;border-radius:6px;overflow:hidden;background:#0E0E0E}
  .cap{padding:5px 2px 7px;font-size:10.5px;line-height:1.45;color:#262626}
  .cap b{font-weight:700;margin-right:4px}
  .cap .tag{color:#6D6D6D}
  .acts{display:flex;align-items:center;gap:6px;padding:2px 2px 0;font-size:9.5px;color:#6D6D6D}
  .acts img{width:21px;height:21px;display:block;filter:invert(1) brightness(.2)}
  .acts .n{margin-right:auto}

  /* ---- AR video post ---- */
  .ar{height:190px}
  .cam{position:absolute;inset:0;overflow:hidden}
  .cam img{width:100%;height:100%;object-fit:cover;transform-origin:52% 62%;
       animation:cam 5s ease-out infinite}
  .fade{position:absolute;inset:0;background:#000;animation:open 5s ease-out infinite}
  .dots i{position:absolute;width:4px;height:4px;border-radius:50%;background:#fff;
      box-shadow:0 0 5px rgba(90,220,255,.9);opacity:0;
      animation:dots 5s linear infinite}
  .plane{position:absolute;left:6%;right:6%;bottom:12%;height:52%;opacity:0;
      animation:plane 5s linear infinite}
  .chair{position:absolute;left:50%;bottom:14%;width:132px;margin-left:-66px;opacity:0;
      transform-origin:50% 92%;animation:chair 5s cubic-bezier(.2,1.5,.4,1) infinite}
  .chair svg{display:block;width:100%;height:auto}
  .hint{position:absolute;left:7px;top:7px;height:20px;padding:0 8px;border-radius:10px;
      background:rgba(20,20,20,.62);color:#fff;font-size:8.5px;letter-spacing:.03em;
      display:flex;align-items:center;gap:4px;white-space:nowrap}
  .hint i{width:4px;height:4px;border-radius:50%;background:#5CE1E6}
  .hint.a{animation:a 5s linear infinite}
  .hint.b{animation:b 5s linear infinite}
  .tryar{position:absolute;left:7px;bottom:7px;height:22px;display:flex;align-items:center;gap:4px;
      padding:0 7px;background:#fff;border:1px solid #111;border-radius:3px;
      font-size:9px;font-weight:600;letter-spacing:.02em;color:#111}
  .tryar img{width:13px;height:13px;display:block}
  .arbadge{position:absolute;right:7px;top:7px;height:20px;padding:0 7px;border-radius:3px;
      background:rgba(0,0,0,.55);color:#fff;font-size:8.5px;letter-spacing:.12em;display:flex;align-items:center}
  /* ---- VR post ---- */
  .vr{height:150px}
  .vr .pano{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
  .vr .shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.16),rgba(0,0,0,0) 26%,rgba(0,0,0,0) 66%,rgba(0,0,0,.34))}
  .vrb{position:absolute;right:7px;bottom:7px;width:42px;height:42px}
  .vrb img{width:42px;height:42px;display:block}
  .vrt{position:absolute;left:8px;bottom:9px;color:#fff;font-size:8.5px;letter-spacing:.05em;
      background:rgba(0,0,0,.5);border-radius:3px;padding:3px 7px}
  /* ---- AR code post ---- */
  .code{height:132px;background:#F4F2ED;display:grid;place-items:center}
  .code .sheet{display:flex;align-items:center;gap:10px;padding:8px 12px 8px 8px;background:#fff;
      border:1px solid #E2DFD7;border-radius:6px;box-shadow:0 6px 14px rgba(0,0,0,.10)}
  .code .sheet svg{width:96px;height:96px;display:block}
  .code .lbl{font-size:9px;line-height:1.5;color:#3A3A3A;max-width:132px}
  .code .lbl b{display:block;font-size:10px;letter-spacing:.04em;margin-bottom:2px}
  .code .lbl em{font-style:normal;color:#8A8A8A;font-size:8px;letter-spacing:.08em;text-transform:uppercase}
  /* ---- bottom nav ---- */
  .nav{position:absolute;left:0;right:0;bottom:0;height:49px;background:#000;display:flex}
  .nav div{flex:1;text-align:center}
  .nav img{width:30px;height:30px;display:block;margin:6px auto 0;object-fit:contain}
  .nav span{display:block;font-size:9.5px;line-height:11px;color:#575757;margin-top:-1px}
  .nav .on span{color:#fff}

  @keyframes open{0%{opacity:1}18%{opacity:0}100%{opacity:0}}
  @keyframes cam{0%{transform:scale(1.1)}100%{transform:scale(1)}}
  @keyframes dots{0%,14%{opacity:0}26%,90%{opacity:.95}100%{opacity:0}}
  @keyframes plane{0%,24%{opacity:0}38%,90%{opacity:.85}100%{opacity:0}}
  @keyframes chair{0%,48%{opacity:0;transform:scale(.55) translateY(10px)}
    58%{opacity:1;transform:scale(1.07) translateY(-2px)}
    66%,100%{opacity:1;transform:scale(1) translateY(0)}}
  @keyframes a{0%,34%{opacity:1}40%,100%{opacity:0}}
  @keyframes b{0%,36%{opacity:0}44%,100%{opacity:1}}
</style>
  <div class="feed">
    <div class="appbar">
      <div class="tabs"><b>Photography</b><b class="on">AR</b><b>Stopmotion</b><b>VR</b></div>
      <div class="icons">
        <img src="${dataW(`${ARS}/home_search.webp`)}" alt="Search">
        <img src="${dataW(`${ARS}/home_burger.webp`)}" alt="Menu">
      </div>
    </div>

    <div class="post">
      <div class="ph">
        <div class="ava" style="background:#2E6B5E">RK</div>
        <div class="who">
          <b>rumahkayu.studio<img src="${data(`${ARS}/verified_badge.png`)}" alt="Verified"></b>
          <span>12 minutes ago &middot; AR</span>
        </div>
        <div class="m">
          <img src="${dataW(`${ARS}/post_save.webp`)}" alt="Save">
          <img src="${dataW(`${ARS}/post_repost.webp`)}" alt="Repost">
          <img src="${dataW(`${ARS}/button_clap.webp`)}" alt="Clap">
        </div>
      </div>
      <div class="media ar">
        <div class="cam"><img src="${dataJ('/tmp/ars-feed/room-39383727.jpg')}" alt="Camera view"></div>
        <div class="fade"></div>
        <div class="dots">
          ${Array.from({ length: 46 }, (_, i) => {
            const x = 6 + ((i * 37) % 88);
            const y = 46 + ((i * 53) % 46);
            return `<i style="left:${x}%;top:${y}%;animation-delay:${(i % 9) * 0.05}s"></i>`;
          }).join('')}
        </div>
        <svg class="plane" viewBox="0 0 340 110" fill="none" preserveAspectRatio="none">
          <g stroke="#EAEAEA" stroke-opacity=".55" stroke-width="1">
            ${Array.from({ length: 9 }, (_, i) => `<line x1="${i * 42.5}" y1="0" x2="${80 + i * 42.5}" y2="110"/>`).join('')}
            ${Array.from({ length: 5 }, (_, i) => `<line x1="0" y1="${i * 27.5}" x2="340" y2="${i * 27.5}"/>`).join('')}
          </g>
        </svg>
        <div class="chair">
          <svg viewBox="0 0 200 170" fill="none">
            <defs>
              <linearGradient id="a1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stop-color="#5FC3BE"/><stop offset="1" stop-color="#3E9E9A"/>
              </linearGradient>
              <linearGradient id="a2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stop-color="#429F9B"/><stop offset="1" stop-color="#2E7D79"/>
              </linearGradient>
            </defs>
            <ellipse cx="100" cy="157" rx="60" ry="9" fill="#000" fill-opacity=".32"/>
            <g stroke="#1F5E5B" stroke-width="1.2" stroke-linejoin="round">
              <rect x="62" y="26" width="76" height="80" rx="10" fill="url(#a1)"/>
              <rect x="70" y="36" width="60" height="62" rx="7" fill="#3B9B97"/>
              <path d="M70 98 L92 104 L108 104 L130 98" stroke="#2C7572" stroke-opacity=".6"/>
              <rect x="48" y="86" width="20" height="34" rx="7" fill="url(#a2)"/>
              <rect x="132" y="86" width="20" height="34" rx="7" fill="url(#a2)"/>
              <rect x="56" y="100" width="88" height="18" rx="6" fill="#4FB3AE"/>
              <rect x="62" y="118" width="7" height="34" rx="2" fill="#1F5E5B"/>
              <rect x="131" y="118" width="7" height="34" rx="2" fill="#1F5E5B"/>
              <rect x="72" y="118" width="6" height="30" rx="2" fill="#2C7572"/>
              <rect x="122" y="118" width="6" height="30" rx="2" fill="#2C7572"/>
            </g>
          </svg>
        </div>
        <div class="hint a"><i></i>Searching for surfaces</div>
        <div class="hint b"><i></i>Surface detected &middot; tap to place</div>
        <div class="tryar"><img src="${dataW(`${ARS}/feed_arobject.webp`)}" alt="">Try AR</div>
        <div class="arbadge">AR</div>
      </div>
      <div class="acts">
        <span class="n">214 claps</span>
        <img src="${dataW(`${ARS}/post_save.webp`)}" alt="Save">
        <img src="${dataW(`${ARS}/post_repost.webp`)}" alt="Repost">
        <img src="${dataW(`${ARS}/button_clap.webp`)}" alt="Clap">
      </div>
      <p class="cap"><b>rumahkayu.studio</b>Scanning the floor, then placing the lounge chair at home. <span class="tag">#ARCore</span></p>
    </div>

    <div class="post">
      <div class="ph">
        <div class="ava" style="background:#3C4A63">AD</div>
        <div class="who">
          <b>arsitektur.daily</b>
          <span>48 minutes ago &middot; VR</span>
        </div>
        <div class="m">
          <img src="${dataW(`${ARS}/post_save.webp`)}" alt="Save">
          <img src="${dataW(`${ARS}/post_repost.webp`)}" alt="Repost">
          <img src="${dataW(`${ARS}/button_clap.webp`)}" alt="Clap">
        </div>
      </div>
      <div class="media vr">
        <img class="pano" src="${dataJ('/tmp/ars-feed/room-5353938.jpg')}" alt="360 photo">
        <div class="shade"></div>
        <div class="vrt">360&deg; photo &middot; drag to look around</div>
        <div class="vrb"><img src="${dataW(`${ARS}/feed_vr.webp`)}" alt="VR"></div>
      </div>
      <div class="acts">
        <span class="n">1,082 claps</span>
        <img src="${dataW(`${ARS}/post_save.webp`)}" alt="Save">
        <img src="${dataW(`${ARS}/post_repost.webp`)}" alt="Repost">
        <img src="${dataW(`${ARS}/button_clap.webp`)}" alt="Clap">
      </div>
      <p class="cap"><b>arsitektur.daily</b>Walk through the green living room in 360. <span class="tag">#VR</span></p>
    </div>

    <div class="post">
      <div class="ph">
        <div class="ava" style="background:#5B4B8A">AR</div>
        <div class="who">
          <b>ars.official<img src="${data(`${ARS}/verified_badge.png`)}" alt="Verified"></b>
          <span>2 hours ago &middot; AR code</span>
        </div>
        <div class="m">
          <img src="${dataW(`${ARS}/post_save.webp`)}" alt="Save">
          <img src="${dataW(`${ARS}/post_repost.webp`)}" alt="Repost">
          <img src="${dataW(`${ARS}/button_clap.webp`)}" alt="Clap">
        </div>
      </div>
      <div class="media code">
        <div class="sheet">
          <svg viewBox="0 0 29 29" shape-rendering="crispEdges" aria-label="AR code">
            <rect width="29" height="29" fill="#fff"/>
            <g fill="#0B0B0B">
              ${(() => {
                const finder = (ox, oy) => `<rect x="${ox}" y="${oy}" width="7" height="7"/><rect x="${ox + 1}" y="${oy + 1}" width="5" height="5" fill="#fff"/><rect x="${ox + 2}" y="${oy + 2}" width="3" height="3"/>`;
                let cells = finder(1, 1) + finder(21, 1) + finder(1, 21);
                for (let y = 0; y < 29; y++) {
                  for (let x = 0; x < 29; x++) {
                    const inFinder = (x < 9 && y < 9) || (x > 19 && y < 9) || (x < 9 && y > 19);
                    if (inFinder) continue;
                    const h = (x * 7 + y * 13 + ((x * y) % 5) * 3) % 11;
                    if (h < 5) cells += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
                  }
                }
                return cells;
              })()}
            </g>
          </svg>
          <div class="lbl">
            <em>Google AR code</em>
            <b>Scan to place the chair</b>
            Point the camera at this code and the model appears on your floor.
          </div>
        </div>
      </div>
      <div class="acts">
        <span class="n">96 claps</span>
        <img src="${dataW(`${ARS}/post_save.webp`)}" alt="Save">
        <img src="${dataW(`${ARS}/post_repost.webp`)}" alt="Repost">
        <img src="${dataW(`${ARS}/button_clap.webp`)}" alt="Clap">
      </div>
      <p class="cap"><b>ars.official</b>Every AR post ships with an AR code. <span class="tag">#ARCode</span></p>
    </div>
  </div>
  <div class="nav">
    <div class="on"><img src="${dataW(`${ARS}/navbar_featured_active.webp`)}" alt=""><span>Featured</span></div>
    <div><img src="${dataW(`${ARS}/navbar_search_inactive.webp`)}" alt=""><span>Search</span></div>
    <div><img src="${dataW(`${ARS}/navbar_profile_inactive.webp`)}" alt=""><span>You</span></div>
    <div><img src="${dataW(`${ARS}/navbar_premium_inactive.webp`)}" alt=""><span>Premium</span></div>
  </div>`);

/* =========================================================================
   tomaas (Android, Kotlin) — com.mobito.tmmin, Toyota TMMIN transport
   res/values/colors.xml, res/layout/activity_login, fragment_home,
   activity_choose_car, list_item_choose_car, list_item_trip, menu/bottom_navigation_menu
   ========================================================================= */
const TOM = '/Volumes/Data Farid/kerja/kerja/android-tomaas/app/src/main/res/drawable-xxhdpi';
const SID = '/Volumes/Data Farid/kerja/SidikMobile/app/src/main/res';
const CER = '/Volumes/Data Farid/kerja/Ceri/app/src/main/res/drawable';

const TOMAAS_LOGIN = html(`
<style>
  body{background:#fff;color:#000;padding:0 30px;display:flex;flex-direction:column;font-family:Oxygen,${FONT}}
  .logo{width:150px;margin:55px auto 0;display:block}
  .fields{margin-top:88px}
  .fld{display:flex;align-items:center;gap:20px;height:54px;border-bottom:1px solid #d0d0d0;
       color:#9d9d9d;font-size:14px;font-weight:300}
  .forgot{margin-top:8px;text-align:right;color:#d71a21;font-size:10px}
  .gap{flex:1}
  .btn{height:55px;border-radius:28px;background:#d71a21;color:#fff;font-size:17px;font-weight:700;
       display:grid;place-items:center;margin-bottom:17.5px}
  .join{display:flex;justify-content:center;gap:4px;font-size:14px;padding-bottom:25px}
  .join b{color:#d71a21;font-weight:600}
</style>
  <img class="logo" src="${data(`${TOM}/logo_tomaas.png`)}" alt="Tomaas">
  <div class="fields">
    <div class="fld"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9d9d9d" stroke-width="1.6"><circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/></svg>Email</div>
    <div class="fld"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9d9d9d" stroke-width="1.6"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>Password</div>
    <div class="forgot">Forgot Password</div>
  </div>
  <div class="gap"></div>
  <div class="btn">Log In</div>
  <div class="btn">Log In LDAP</div>
  <div class="join">Not a member yet? <b>Get an account</b></div>`);

const TOMAAS_HOME = html(`
<style>
  body{background:#fff;display:flex;flex-direction:column;font-family:Oxygen,${FONT}}
  .hero{position:relative;flex:none;height:300px;
        background:url("${data(`${TOM}/bg_light_city.png`)}") center 30%/cover no-repeat}
  .hero:after{content:"";position:absolute;inset:0;
        background:linear-gradient(to bottom,rgba(255,255,255,.35),rgba(255,255,255,.1) 45%,#fff)}
  .hd{position:absolute;top:25px;left:30px;right:30px;display:flex;justify-content:space-between;
      align-items:flex-start;color:#d71a21;z-index:2}
  .greet{font-size:14px}
  .name{font-size:17px;font-weight:700;margin-top:2px}
  .city{font-size:26px;font-weight:700;line-height:1}
  .newtrip{margin:-22px 12px 0;position:relative;z-index:3;flex:none;height:50px;border-radius:50px;
      background:#fff;box-shadow:0 6px 18px rgba(0,0,0,.12);display:grid;place-items:center;
      color:#58595b;font-size:17px}
  .empty{margin-top:26px;text-align:center;color:#9aa2a5;font-size:14px}
  .nav{margin-top:auto;flex:none;height:84px;border-top:1px solid #eee;display:flex;align-items:center;
      padding-bottom:12px}
  .nav div{flex:1;display:flex;flex-direction:column;align-items:center;gap:5px;color:#9aa2a5;
      font-size:10px;font-family:${FONT}}
  .nav .on{color:#d71a21}
</style>
  <div class="hero">
    <div class="hd">
      <div><div class="greet">Good Morning,</div><div class="name">Taylor Swift</div></div>
      <div class="city">Jakarta</div>
    </div>
  </div>
  <div class="newtrip">Create a new trip</div>
  <div class="empty">There is no 'on the way' Trip</div>
  <div class="nav">
    <div class="on"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 11 12 4l8 7"/><path d="M6 10v10h12V10"/></svg>Home</div>
    <div><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 1.5"/></svg>My Trips</div>
    <div><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.4"/></svg>Near Me</div>
    <div><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="5" width="16" height="12" rx="2"/><path d="M6 21h12M8 17v4M16 17v4"/></svg>Lines</div>
    <div><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/></svg>My Profile</div>
  </div>`);

const TOMAAS_CAR = (name, plate, seats) => `
  <div class="car">
    <div class="l">
      <div class="nm">${name}</div>
      <div class="pl">${plate}</div>
      <div class="cap">${seats}</div>
    </div>
    <img src="${data(`${TOM}/car.png`)}" alt="${name}">
  </div>`;

const TOMAAS_CHOOSE = html(`
<style>
  body{background:#fff;font-family:Oxygen,${FONT};display:flex;flex-direction:column}
  .bar{flex:none;height:56px;display:flex;align-items:center;padding:0 20px;gap:14px}
  .bar b{color:#d71a21;font-size:18px}
  .list{flex:1;display:flex;flex-direction:column;gap:14px;padding:12px 32px}
  .car{position:relative;flex:none;height:132px;border-radius:10px;background:#fff;
       box-shadow:0 3px 14px rgba(0,0,0,.10);padding:20px 15px;display:flex;justify-content:space-between}
  .nm{font-size:17px;font-weight:700;color:#58595b}
  .pl{margin-top:6px;font-size:14px;color:#9d9d9d}
  .cap{margin-top:12px;width:32px;height:32px;border-radius:50%;background:#d71a21;color:#fff;
       display:grid;place-items:center;font-size:14px}
  .car img{width:128px;height:100%;object-fit:contain;align-self:center}
</style>
  <div class="bar"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d71a21" stroke-width="2" stroke-linecap="round"><path d="m14 6-6 6 6 6"/></svg><b>Choose Car</b></div>
  <div class="list">
    ${TOMAAS_CAR('Toyota Innova E M/T', 'Odd plate', '6')}
    ${TOMAAS_CAR('Toyota Hiace Commuter', 'Even plate', '12')}
    ${TOMAAS_CAR('Toyota Avanza G A/T', 'Odd plate', '4')}
  </div>`);

/* =========================================================================
   SidikMobile (Android, Kotlin) — id.alpha.sidik, asset inventory
   res/values/colors.xml (#f09041), layout/activity_login, activity_dashboard,
   fragment_dashboard (Pengelolaan Aset), activity_qrcode
   ========================================================================= */
const SIDIK_LOGIN = html(`
<style>
  body{background:#fff url("${dataW(`${SID}/drawable-xxhdpi/bg_login_left.webp`)}") center/cover no-repeat;
       color:#111827;font-family:${FONT}}
  .top{text-align:center;padding-top:62px}
  .top img{width:108px;display:block;margin:0 auto}
  .name{font-size:27px;font-weight:800;letter-spacing:2px;margin-top:10px}
  .sub{font-size:12px;color:#6B7280;margin-top:5px}
  .card{margin:34px 22px 0;background:#fff;border-radius:16px;padding:24px 22px;
        box-shadow:0 18px 44px rgba(30,58,95,.14)}
  .lb{font-size:12px;color:#6B7280;margin:14px 0 7px}
  .fld{height:46px;border-radius:20px;border:1px solid #F2F2F5;background:#FDFDFD;
       display:flex;align-items:center;padding:0 16px;font-size:13px;color:#b3b5b7}
  .remember{display:flex;align-items:center;gap:8px;margin-top:15px;font-size:12px;color:#6B7280}
  .box{width:15px;height:15px;border-radius:3px;background:#f09041}
  .signin{margin-top:15px;height:48px;border-radius:20px;background:#f09041;color:#fff;
       font-size:14px;font-weight:700;display:grid;place-items:center}
  .reg{margin-top:20px;text-align:center;font-size:12px;color:#6B7280}
  .reg b{color:#f09041}
</style>
  <div class="top">
    <img src="${dataW(`${SID}/drawable-xxhdpi/logomark.webp`)}" alt="SIDIK">
    <div class="name">SIDIK</div>
    <div class="sub">Inventarisasi dan Distribusi</div>
  </div>
  <div class="card">
    <div class="lb">Username</div>
    <div class="fld">Enter your username</div>
    <div class="lb">Password</div>
    <div class="fld">Masukan Password</div>
    <div class="remember"><span class="box"></span>Remember</div>
    <div class="signin">Sign in</div>
    <div class="reg">Belum registrasi device? <b>Register</b></div>
  </div>`);

const SIDIK_STAT = (label, bg) => `
  <div class="stat">
    <div class="ic" style="background:${bg}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8"><path d="M3 8 12 3l9 5v9l-9 5-9-5Z"/><path d="M3 8l9 5 9-5M12 13v9"/></svg></div>
    <div class="n">0</div><div class="t">${label}</div>
  </div>`;

const SIDIK_DASHBOARD = html(`
<style>
  body{background:#F4F7FE;color:#111827;font-family:${FONT};display:flex;flex-direction:column}
  .top{flex:none;height:76px;background:#fff;display:flex;align-items:center;padding:0 14px;gap:10px}
  .top .ava{width:40px;height:40px;border-radius:50%;overflow:hidden;flex:none}
  .top .ava img{width:100%;height:100%;object-fit:cover;display:block}
  .who b{display:block;font-size:13px;font-weight:700}
  .who span{display:block;font-size:10px;color:#6B7280}
  .right{margin-left:auto;display:flex;align-items:center;gap:8px;color:#6B7280;font-size:10px;
         text-align:right}
  .ic2{width:30px;height:30px;border-radius:50%;background:#F4F7FE;display:grid;place-items:center}
  .pad{padding:20px 16px}
  h2{font-size:15px;font-weight:700;margin-bottom:14px}
  .grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .stat{background:#fff;border-radius:12px;padding:16px 14px;box-shadow:0 6px 16px rgba(17,24,39,.05)}
  .stat .ic{width:34px;height:34px;border-radius:9px;display:grid;place-items:center}
  .stat .n{font-size:26px;font-weight:800;margin-top:12px}
  .stat .t{font-size:11px;color:#6B7280;margin-top:2px}
</style>
  <div class="top">
    <div class="ava"><img src="${dataW(`${SID}/drawable/profile.webp`)}" alt=""></div>
    <div class="who"><b>Farid S.</b><span>Asset Admin</span></div>
    <div class="right">
      <div><div>10 Oktober 2023</div><div>13:00</div></div>
      <div class="ic2"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#6B7280" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.4 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12"/></svg></div>
      <div class="ic2"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#6B7280" stroke-width="1.8"><path d="M18 8a6 6 0 1 0-12 0c0 6-2 7-2 7h16s-2-1-2-7"/><path d="M10.3 21a2 2 0 0 0 3.4 0"/></svg></div>
    </div>
  </div>
  <div class="pad">
    <h2>Pengelolaan Aset</h2>
    <div class="grid">
      ${SIDIK_STAT('Rusak Ringan', '#F04F47')}
      ${SIDIK_STAT('Rusak Berat', '#b73054')}
      ${SIDIK_STAT('Serviceable', '#11C15B')}
      ${SIDIK_STAT('Unserviceable', '#f09041')}
    </div>
  </div>`);

const SIDIK_QR = html(`
<style>
  body{background:#0d0f12;overflow:hidden}
  .cam{position:absolute;inset:0;background:
      radial-gradient(60% 40% at 50% 40%,#2b3038 0%,#15181d 60%,#0b0d10 100%)}
  .cam:before{content:"";position:absolute;inset:0;
      background:repeating-linear-gradient(115deg,rgba(255,255,255,.035) 0 2px,transparent 2px 7px)}
  .shade{position:absolute;inset:0;background:rgba(0,0,0,.45)}
  .frame{position:absolute;top:50%;left:50%;width:250px;height:250px;transform:translate(-50%,-50%);
      background:transparent;box-shadow:0 0 0 3000px rgba(0,0,0,.28);border-radius:6px}
  .c{position:absolute;width:38px;height:38px;border:4px solid #f09041}
  .c1{top:-2px;left:-2px;border-right:0;border-bottom:0;border-radius:6px 0 0 0}
  .c2{top:-2px;right:-2px;border-left:0;border-bottom:0;border-radius:0 6px 0 0}
  .c3{bottom:-2px;left:-2px;border-right:0;border-top:0;border-radius:0 0 0 6px}
  .c4{bottom:-2px;right:-2px;border-left:0;border-top:0;border-radius:0 0 6px 0}
  .back{position:absolute;top:11px;left:14px;width:48px;height:48px;display:grid;place-items:center}
</style>
  <div class="cam"></div><div class="shade"></div>
  <div class="frame"><i class="c c1"></i><i class="c c2"></i><i class="c c3"></i><i class="c c4"></i></div>
  <div class="back"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="m15 6-6 6 6 6"/></svg></div>`);

/* =========================================================================
   CeriTech (Android, Java) — com.development.ceritech, coffee monitoring
   res/values/colors.xml (#6E7692, blue_text #3B6FD5), layout/activity_login,
   fragment_home, fragment_graph, menu/bottom_navigation
   ========================================================================= */
const CERI_LOGIN = html(`
<style>
  body{background:#fff;color:#2F395B;font-family:${FONT};padding:0 30px}
  .birru{width:140px;display:block;margin:44px auto 0}
  .tag{text-align:center;color:#6E7692;font-size:13px;margin-top:14px}
  .pow{margin-top:26px;text-align:center;font-size:11px;color:#7B7B7B}
  .ct{width:120px;display:block;margin:10px auto 0}
  .sup{margin-top:18px;text-align:center;font-size:11px;color:#7B7B7B}
  .bj{width:96px;display:block;margin:8px auto 0}
  .form{margin-top:34px}
  .lb{font-size:13px;color:#6E7692}
  .fld{height:40px;border-bottom:1px solid #CECECE;display:flex;align-items:center;
       font-size:15px;color:#b3b5b7}
  .fld svg{margin-left:auto}
  .btn{margin-top:34px;height:44px;border-radius:6px;background:#3B6FD5;color:#fff;font-size:15px;
       display:grid;place-items:center}
  .forgot{margin-top:22px;text-align:left;color:#3B6FD5;font-size:13px}
</style>
  <img class="birru" src="${data(`${CER}/logo_birru.png`)}" alt="CeriTech">
  <div class="tag">Smart Coffee Monitoring</div>
  <div class="pow">powered by</div>
  <img class="ct" src="${data(`${CER}/ceritech_login.png`)}" alt="CeriTech">
  <div class="sup">supported by</div>
  <img class="bj" src="${data(`${CER}/bijabar.png`)}" alt="Bijabar">
  <div class="form">
    <div class="lb">Email</div>
    <div class="fld">Enter your email</div>
    <div class="lb" style="margin-top:22px">Password</div>
    <div class="fld">Enter your password
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7B7B7B" stroke-width="1.7"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.6"/></svg>
    </div>
    <div class="btn">Login</div>
    <div class="forgot">Forgot password ?</div>
  </div>`);

const CERI_HOME = html(`
<style>
  body{background:#F7F9FB;color:#2F395B;font-family:${FONT};display:flex;flex-direction:column}
  .pad{flex:1;padding:26px 21px 0;overflow:hidden}
  .owner{font-size:19px;font-weight:700;color:#000}
  .sub{margin-top:10px;display:flex;gap:5px;font-size:13px;color:#6E7692}
  .cards{margin-top:26px;display:flex;gap:20px}
  .card{flex:1;height:120px;background:#fff;border:1px solid #E7EBF5;border-radius:6px;padding:10px;
        position:relative}
  .card img{width:40px;height:40px;object-fit:contain;display:block;margin-left:auto}
  .card .n{font-size:19px;font-weight:700;color:#000;margin-top:6px}
  .card .t{margin-top:5px;font-size:13px;color:#6E7692}
  h2{font-size:19px;font-weight:700;color:#000;margin-top:34px}
  .empty{margin-top:13px;height:153px;border-radius:6px;background:#fff;border:1px solid #E7EBF5;
         display:grid;place-items:center;color:#7B7B7B;font-size:13px}
  .nav{flex:none;height:72px;background:#fff;border-top:1px solid #E7EBF5;display:flex;
       align-items:center;padding-bottom:8px}
  .nav div{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;font-size:9px;color:#7B7B7B}
  .nav .on{color:#6E7692}
  .add{width:46px;height:46px;border-radius:50%;background:#3B6FD5;display:grid;place-items:center;
       margin-top:-18px;box-shadow:0 6px 14px rgba(59,111,213,.35)}
</style>
  <div class="pad">
    <div class="owner">William</div>
    <div class="sub"><span>Fermentation</span><span>Drying</span></div>
    <div class="cards">
      <div class="card"><img src="${data(`${CER}/new_cerifer.png`)}" alt=""><div class="n">0</div><div class="t">Fermentation process</div></div>
      <div class="card"><img src="${data(`${CER}/new_cerigar.png`)}" alt=""><div class="n">0</div><div class="t">Drying process</div></div>
    </div>
    <h2>Ongoing process</h2>
    <div class="empty">No available process</div>
  </div>
  <div class="nav">
    <div class="on"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6E7692" stroke-width="1.8"><path d="M4 11 12 4l8 7"/><path d="M6 10v10h12V10"/></svg>Home</div>
    <div><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7B7B7B" stroke-width="1.8"><path d="M6 3h9l4 4v14H6Z"/><path d="M9 9h6M9 13h6M9 17h4"/></svg>Process</div>
    <div><div class="add"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></div></div>
    <div><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7B7B7B" stroke-width="1.8"><path d="M3 8 12 3l9 5v9l-9 5-9-5Z"/><path d="M3 8l9 5 9-5"/></svg>Product</div>
    <div><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7B7B7B" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/></svg>Account</div>
  </div>`);

const CERI_GRAPH = html(`
<style>
  body{background:#fff;color:#2F395B;font-family:${FONT};display:flex;flex-direction:column}
  .bar{flex:none;height:56px;display:flex;align-items:center;padding:0 18px;gap:12px;background:#fff}
  .bar b{font-size:17px;color:#2F395B}
  .tabs{display:flex;gap:7px;padding:12px 13px 0}
  .tab{flex:1;height:34px;border-radius:6px;display:grid;place-items:center;font-size:9px;
       color:#6E7692;border:1px solid #6E7692;background:#fff}
  .tab.on{background:#3B6FD5;border-color:#3B6FD5;color:#fff}
  .metrics{display:flex;gap:8px;padding:14px 14px 0;font-size:11px;color:#6E7692}
  .metrics span{border:1px solid #E7EBF5;border-radius:6px;padding:4px 9px}
  .metrics .on{border-color:#3B6FD5;color:#3B6FD5}
  .chart{margin:16px 14px 0;height:300px;border:1px solid #E7EBF5;border-radius:6px;position:relative}
  .legend{position:absolute;top:10px;left:12px;display:flex;gap:12px;font-size:9px;color:#7B7B7B}
  .legend i{display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:4px}
  .ln{stroke-dasharray:600;stroke-dashoffset:600;animation:draw 4s ease-in-out infinite}
  @keyframes draw{0%{stroke-dashoffset:600}55%{stroke-dashoffset:0}82%{stroke-dashoffset:0}100%{stroke-dashoffset:-600}}
  .pdf{margin:18px 14px 0;height:44px;border-radius:6px;background:#3B6FD5;color:#fff;font-size:15px;
       display:grid;place-items:center}
</style>
  <div class="bar"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2F395B" stroke-width="2" stroke-linecap="round"><path d="m14 6-6 6 6 6"/></svg><b>Graph</b></div>
  <div class="tabs">
    <div class="tab">All</div><div class="tab">1 Hour</div><div class="tab on">1 Day</div>
    <div class="tab">7 Days</div><div class="tab">15 Days</div>
  </div>
  <div class="metrics"><span class="on">pH</span><span>T</span><span>Light</span><span>Bean</span><span>MC</span></div>
  <div class="chart">
    <div class="legend"><span><i style="background:#3B6FD5"></i>pH</span><span><i style="background:#f75265"></i>Bean</span><span><i style="background:#6ef585"></i>MC</span></div>
    <svg width="100%" height="100%" viewBox="0 0 330 300" preserveAspectRatio="none">
      <g stroke="#E7EBF5" stroke-width="1">
        <path d="M44 40h278M44 95h278M44 150h278M44 205h278M44 260h278"/>
      </g>
      <g fill="#7B7B7B" font-size="9" font-family="${FONT}">
        <text x="34" y="44" text-anchor="end">9</text><text x="34" y="99" text-anchor="end">7</text>
        <text x="34" y="154" text-anchor="end">5</text><text x="34" y="209" text-anchor="end">3</text>
        <text x="34" y="264" text-anchor="end">0</text>
      </g>
      <path d="M44 190 90 150 136 170 182 120 228 138 274 88 322 108" class="ln" fill="none" stroke="#3B6FD5" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M44 220 90 205 136 214 182 185 228 198 274 170 322 182" class="ln" fill="none" stroke="#f75265" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M44 245 90 236 136 240 182 226 228 232 274 215 322 222" class="ln" fill="none" stroke="#6ef585" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  </div>
  <div class="pdf">Generate PDF</div>`);

/* ---------- write ---------- */
const all = [
  { slug: 'islamic-mind', screens: [ISLAMIC_RESULT, ISLAMIC_HOME, ISLAMIC_QUIZ] },
  { slug: 'kendali', screens: [KENDALI_REGISTER, KENDALI_LOGIN, KENDALI_HOME] },
  { slug: 'ars-ar-vr', screens: [ARS_HOME, ARS_POST, ARS_LOGIN, ARS_FEED] },
  { slug: 'my-nissan-car', screens: [NISSAN_BOOKING, NISSAN_HOME, NISSAN_LOGIN] },
  { slug: 'astrnt-video-interview', screens: [ASTRNT_CODE, ASTRNT_SECTION, ASTRNT_MCQ, ASTRNT_RECORD] },
  { slug: 'seo-pulse', screens: [SEO_METRICS, SEO_SUMMARY, SEO_TREND] },
  { slug: 'tomaas', screens: [TOMAAS_LOGIN, TOMAAS_HOME, TOMAAS_CHOOSE] },
  { slug: 'sidikmobile', screens: [SIDIK_LOGIN, SIDIK_DASHBOARD, SIDIK_QR] },
  { slug: 'ceritech', screens: [CERI_LOGIN, CERI_HOME, CERI_GRAPH] },
];

const written = [];
for (const s of all) {
  s.screens.forEach((h, i) => {
    const f = path.join(dir(s.slug), `screen-${i + 1}.html`);
    fs.writeFileSync(f, h);
    written.push({ slug: s.slug, file: f });
  });
}
console.log(JSON.stringify(written, null, 1));
