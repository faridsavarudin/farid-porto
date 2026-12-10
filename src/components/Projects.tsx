import Section from './Section';
import SectionHeader from './SectionHeader';
import ProjectCard from './ProjectCard';
import { projects } from '@/data/projects';
import { resolveScreens } from '@/lib/screens';

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeader
        eyebrow="All work"
        title="Projects"
        intro="Every project, newest first, each with the same weight. Open any entry for highlights, challenges and impact."
      />

      <ol className="plist__more">
        {projects.map((p) => {
          const shots = resolveScreens(p);
          const real = shots.filter((s) => s.src);
          const phones = real.filter((s) => s.device === 'phone');
          return (
            <li key={p.slug}>
              <ProjectCard
                project={p}
                thumbs={phones.length ? phones.slice(0, 4) : real.length ? real.slice(0, 4) : shots.slice(0, 1)}
              />
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
