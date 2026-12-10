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
 *
 * Writes /tmp/porto-screens/<slug>/screen-N.html (390x845 phone).
 */
import fs from 'node:fs';
import path from 'node:path';

const OUT = '/tmp/porto-screens';
const FONT = 'Roboto,"Helvetica Neue",Helvetica,Arial,sans-serif';

const data = (p) => `data:image/png;base64,${fs.readFileSync(p).toString('base64')}`;
const dataW = (p) => `data:image/webp;base64,${fs.readFileSync(p).toString('base64')}`;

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

/* ---------- write ---------- */
const all = [
  { slug: 'islamic-mind', screens: [ISLAMIC_RESULT, ISLAMIC_HOME, ISLAMIC_QUIZ] },
  { slug: 'kendali', screens: [KENDALI_REGISTER, KENDALI_LOGIN, KENDALI_HOME] },
  { slug: 'ars-ar-vr', screens: [ARS_POST, ARS_LOGIN, ARS_REGISTER] },
  { slug: 'my-nissan-car', screens: [NISSAN_BOOKING, NISSAN_HOME, NISSAN_LOGIN] },
  { slug: 'astrnt-video-interview', screens: [ASTRNT_CODE, ASTRNT_SECTION, ASTRNT_MCQ] },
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
