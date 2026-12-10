import type { CSSProperties } from 'react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import Mockups from './Mockups';
import { projects } from '@/data/projects';
import { resolveScreens } from '@/lib/screens';

const showcase = projects.find((p) => p.slug === 'gov-construction-monitoring')!;

const stats = [
  { value: '9 yrs', label: 'native Android' },
  { value: String(projects.length), label: 'projects' },
  { value: '4', label: 'realtime systems' },
];

export default function Hero() {
  return (
    <section id="home" className="hero" itemScope itemType="https://schema.org/Person">
      <div className="hero__glow" aria-hidden="true" />
      <meta itemProp="name" content="Farid Savarudin" />
      <div className="wrap hero__inner">
        <div className="hero__main">
          <div className="hero__copy">
            <p className="hero__kicker">Available for work ·{'\u00a0'}Bandung, Indonesia</p>
            <h1 itemProp="jobTitle">
              Full-stack and <span className="grad">mobile</span> engineer
            </h1>
            <p className="lead" itemProp="description">
              Shipping mobile, backend and web apps, now with AI agents.
            </p>
            <div className="hero__actions">
              <a href="#projects" className="btn btn--primary">View my work</a>
              <a href="#contact" className="btn">Contact me</a>
              <a href="https://github.com/faridsavarudin" className="link-icon" itemProp="url" target="_blank" rel="noopener noreferrer me">
                <FiGithub aria-hidden="true" />GitHub
              </a>
              <a href="https://linkedin.com/in/farid-savarudin" className="link-icon" itemProp="sameAs" target="_blank" rel="noopener noreferrer me">
                <FiLinkedin aria-hidden="true" />LinkedIn
              </a>
            </div>
          </div>
          <figure className="hero__visual" style={{ '--hue': showcase.hue } as CSSProperties}>
            <Mockups screens={resolveScreens(showcase)} layout={showcase.layout} title={showcase.title} />
            <figcaption>
              <span className="eyebrow">Now building</span>
              <span>{showcase.title}, {showcase.dateRange}</span>
            </figcaption>
          </figure>
        </div>
        <ul className="stat-chips" aria-label="At a glance">
          {stats.map((s) => (
            <li key={s.label} className="stat-chip">
              <span className="stat-chip__value">{s.value}</span>
              <span className="stat-chip__label">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
