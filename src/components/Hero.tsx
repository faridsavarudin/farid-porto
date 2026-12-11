import type { CSSProperties } from 'react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { projects } from '@/data/projects';

/** One screen from each of three real projects, so no single project stars in the hero. */
const deck = [
  { slug: 'gov-construction-monitoring', src: '/projects/gov-construction-monitoring/screen-3.gif', title: 'Construction Monitoring' },
  { slug: 'xora-connect', src: '/projects/xora-connect/screen-1.gif', title: 'XORA Connect' },
  { slug: 'astrnt-video-interview', src: '/projects/astrnt-video-interview/screen-1.gif', title: 'ASTRNT Video Interview' },
];

const stats = [
  { value: '9 yrs', label: 'production experience' },
  { value: String(projects.length), label: 'projects' },
  { value: '3', label: 'mobile stacks: Android, Flutter, KMP' },
];

export default function Hero() {
  return (
    <section id="home" className="hero" itemScope itemType="https://schema.org/Person">
      <div className="hero__glow" aria-hidden="true" />
      <meta itemProp="name" content="Farid Savarudin" />
      <div className="wrap hero__inner">
        <div className="hero__main">
          <div className="hero__copy">
            <p className="hero__kicker">Bandung / Cimahi, Indonesia · Remote</p>
            <h1 itemProp="jobTitle">
              Software engineer:<br />mobile & full-stack.
            </h1>
            <p className="lead" itemProp="description">
              Nine years shipping production software. Android in Kotlin and Jetpack Compose,
              Flutter, Android and iOS from one Kotlin Multiplatform codebase, and full-stack
              web systems with Python, FastAPI, PostgreSQL and Next.js.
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
          <figure className="hero__portrait">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/farid-savarudin.jpg" alt="Farid Savarudin smiling in front of a colorful LEGO wall" width="1400" height="1050" fetchPriority="high" />
            <figcaption>Farid Savarudin <span>Android · Flutter · KMP · Full-Stack</span></figcaption>
          </figure>
        </div>
          <figure className="hero__visual hero__recent">
            <div className="hero__deck" aria-label="Screens from recent projects">
              {deck.map((s, i) => (
                <div className="dev dev--phone hero__phone" key={s.slug} style={{ '--i': i } as CSSProperties}>
                  <div className="dev__screen">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <picture><source media="(prefers-reduced-motion: reduce)" srcSet={s.src.replace('.gif', '-still.png')} /><img src={s.src} alt={`${s.title} screen`} loading={i === 1 ? 'eager' : 'lazy'} decoding="async" /></picture>
                  </div>
                </div>
              ))}
            </div>
            <figcaption>
              <span className="eyebrow">Recent work</span>
              <span>Mobile screens from three different projects</span>
            </figcaption>
          </figure>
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
