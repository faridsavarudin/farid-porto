import { chromium } from '/Users/farid/.npm/_npx/9833c18b2d85bc59/node_modules/playwright/index.mjs';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
const OUT = '/Users/farid/farid-porto/public/projects';
const jobs = [
  { slug: 'xora-connect', n: 3, w: 390, h: 845, secs: 8 },
  { slug: 'locoandroid', n: 2, w: 1024, h: 672, secs: 1.8 },
  { slug: 'jplmonitor', n: 1, w: 1024, h: 672, secs: 7 },
  { slug: 'ceritech', n: 3, w: 390, h: 845, secs: 4 },
];
const FPS = 10;
const b = await chromium.launch({ channel: 'chrome' });
for (const j of jobs) {
  const dir = `/tmp/anim-${j.slug}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir);
  const p = await b.newPage({ viewport: { width: j.w, height: j.h }, deviceScaleFactor: 1 });
  await p.goto(`file:///tmp/porto-screens/${j.slug}/screen-${j.n}.html`);
  await p.waitForTimeout(300);
  // freeze animations and step them with the Web Animations API — deterministic frames
  await p.evaluate(() => document.getAnimations().forEach(a => a.pause()));
  const frames = Math.round(j.secs * FPS);
  for (let i = 0; i < frames; i++) {
    await p.evaluate((t) => document.getAnimations().forEach(a => { a.currentTime = t + (a.effect.getTiming().delay < 0 ? -a.effect.getTiming().delay : 0); }), i * 1000 / FPS);
    await p.screenshot({ path: `${dir}/f${String(i).padStart(3, '0')}.png` });
  }
  await p.close();
  const gif = `${OUT}/${j.slug}/screen-${j.n}.gif`;
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', `${dir}/f%03d.png`,
    '-filter_complex', '[0:v]split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=3:diff_mode=rectangle',
    '-loop', '0', gif]);
  fs.rmSync(`${OUT}/${j.slug}/screen-${j.n}.png`, { force: true });
  console.log(gif, (fs.statSync(gif).size / 1024 | 0) + 'KB', frames, 'frames');
}
await b.close();
