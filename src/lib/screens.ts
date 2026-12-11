import fs from 'node:fs';
import path from 'node:path';
import type { ProjectDetail, Screen } from '@/data/projects';

const EXT = ['gif', 'png', 'webp', 'jpg', 'jpeg'];

/** Server-only. Attaches src to each screen whose file exists under /public/projects/<slug>/, so missing files never 404. */
export function resolveScreens(project: ProjectDetail): Screen[] {
  let files: string[] = [];
  try {
    files = fs.readdirSync(path.join(process.cwd(), 'public', 'projects', project.slug));
  } catch {}
  return project.screens.map((screen, i) => {
    const hit = EXT.map((e) => `screen-${i + 1}.${e}`).find((f) => files.includes(f));
    const still = `screen-${i + 1}-still.png`;
    return hit ? { ...screen, src: `/projects/${project.slug}/${hit}`, ...(files.includes(still) ? { still: `/projects/${project.slug}/${still}` } : {}) } : screen;
  }).filter((_, i) => !(project.slug === 'astrnt-video-interview' && i === 1) && !(project.slug === 'ars-ar-vr' && i === 2));
}
