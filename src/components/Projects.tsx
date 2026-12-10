import Section from './Section';
import SectionHeader from './SectionHeader';
import ProjectCard from './ProjectCard';
import { projects, featuredSlugs } from '@/data/projects';
import { resolveScreens } from '@/lib/screens';

export default function Projects() {
  const featured = featuredSlugs.flatMap((slug) => projects.filter((p) => p.slug === slug));
  const more = projects.filter((p) => !featuredSlugs.includes(p.slug));

  return (
    <Section id="projects">
      <SectionHeader
        eyebrow="Selected work"
        title="Projects"
        intro="What was built, in which role and over what period. Open any entry for highlights, challenges and impact."
      />

      <ol className="plist">
        {featured.map((p) => (
          <li key={p.slug}>
            <ProjectCard project={p} screens={resolveScreens(p)} />
          </li>
        ))}
      </ol>

      <div className="more">
        <SectionHeader eyebrow="Earlier work" title="More work" intro="Earlier and supporting projects, newest first." />
        <ol className="plist__more">
          {more.map((p) => {
            const shots = resolveScreens(p);
            const phones = shots.filter((s) => s.device === "phone");
            const realPhones = phones.filter((s) => s.src);
            return (
              <li key={p.slug}>
                <ProjectCard project={p} thumbs={realPhones.length ? realPhones : phones.slice(0, 1)} />
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
