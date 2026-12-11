'use client';

import { useState, type CSSProperties } from 'react';
import Reveal from './Reveal';
import ProjectCard from './ProjectCard';
import { tracks, type ProjectDetail, type Screen, type Track } from '@/data/projects';

export interface Entry { project: ProjectDetail; screens: Screen[]; thumbs: Screen[] }

export default function ProjectList({ entries }: { entries: Entry[] }) {
  const [track, setTrack] = useState<Track | 'All'>('All');
  const shown = track === 'All' ? entries : entries.filter((e) => e.project.tracks.includes(track));
  return (
    <>
      <div className="filter" role="tablist" aria-label="Filter projects by stack">
        {(['All', ...tracks] as const).map((t) => (
          <button key={t} type="button" role="tab" aria-selected={track === t} className="chip" onClick={() => setTrack(t)}>
            {t}
            <span className="filter__n">{t === 'All' ? entries.length : entries.filter((e) => e.project.tracks.includes(t)).length}</span>
          </button>
        ))}
      </div>
      <ol className="plist__more" aria-live="polite">
        {shown.map((e, i) => (
          <li key={e.project.slug}>
            <Reveal className="plist__item" style={{ '--rd': i % 2 } as CSSProperties}>
              <ProjectCard project={e.project} screens={e.screens} thumbs={e.thumbs} />
            </Reveal>
          </li>
        ))}
      </ol>
    </>
  );
}
