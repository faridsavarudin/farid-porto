import Section from './Section';
import SectionHeader from './SectionHeader';
import ProjectList, { type Entry } from './ProjectList';
import { featured, projects } from '@/data/projects';
import { resolveScreens } from '@/lib/screens';

export default function Projects() {
  const rank = (slug: string) => { const i = featured.indexOf(slug); return i === -1 ? featured.length : i; };
  const entries: Entry[] = [...projects]
    .sort((a, b) => rank(a.slug) - rank(b.slug))
    .map((p) => {
      const shots = resolveScreens(p);
      const real = shots.filter((s) => s.src);
      const phones = real.filter((s) => s.device === 'phone');
      return { project: p, screens: real, thumbs: phones.length ? phones.slice(0, 4) : real.length ? real.slice(0, 4) : shots.slice(0, 1) };
    });

  return (
    <Section id="projects">
      <SectionHeader
        eyebrow="All work"
        title="Projects"
        intro="One featured project per stack first, then everything else newest first. Filter by stack, and open any entry for highlights, challenges and impact."
      />
      <ProjectList entries={entries} />
    </Section>
  );
}
