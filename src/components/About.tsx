import Section from './Section';
import SectionHeader from './SectionHeader';
import { projects } from '@/data/projects';

const highlights = [
  {
    title: 'Full-stack and mobile',
    description:
      'Flutter with Riverpod and BLoC, FastAPI and Laravel backends on PostgreSQL, React, Next.js and Astro dashboards with Tailwind CSS, and nine years of native Android in Kotlin.',
  },
  {
    title: 'AI-assisted development',
    description:
      'Daily work with AI coding agents (OpenCode, OpenChamber, oh-my-opencode-slim, Claude Code) in parallel lanes with clear scopes, plus n8n workflows and LLM APIs. Every AI-generated change is reviewed, debugged and tested before merge.',
  },
  {
    title: 'End-to-end ownership',
    description:
      'From schema and API to mobile, web and deployment: Docker Compose on Linux VPS, GitHub Actions and GitLab CI, production debugging and written handover documentation.',
  },
];

const numbers = [
  { value: String(projects.length), label: 'projects in this record' },
  { value: '~6 yrs', label: 'owning the ASTRNT candidate app' },
  { value: '~89%', label: 'shared code in XORA Connect (KMP)' },
  { value: '4', label: 'realtime Android systems shipped' },
];

export default function About() {
  return (
    <Section id="about">
      <div className="about">
        <div className="about__main">
          <SectionHeader eyebrow="About" title="Full-stack and mobile engineer, building with AI coding agents" />
        <div className="about__body">
          <p>
            Today I build a government monitoring platform end to end: an offline-first Flutter
            app with Riverpod, a FastAPI backend on PostgreSQL, and a Next.js dashboard with
            Tailwind CSS, all behind a shared OpenAPI contract that CI checks on every change. I
            direct AI coding agents in parallel lanes and review, debug and test every result
            before it is merged.
          </p>
          <p>
            Before that, from 2020 to 2026 I owned the candidate-facing Android app at ASTRNT,
            including its Java-to-Kotlin migration on a live app with no feature freeze, then
            moved into full-stack work: Laravel, React and Vue web apps, a Node.js and Playwright
            job-scraping pipeline that ran weekly in production for a year, and LLM integration
            with model fallback.
          </p>
          <p>
            Earlier mobile work includes four realtime Android systems and a Kotlin Multiplatform
            passenger app for Android and iOS, plus production Flutter apps built with BLoC and
            GetX. I am most useful on failure modes that only show up in production: half-open
            sockets, sync bugs and errors that never raise. Based in Bandung, open to hybrid and
            remote work.
          </p>
        </div>
        </div>

        <ul className="numbers" aria-label="In numbers">
          {numbers.map((n) => (
            <li key={n.label} className="number">
              <span className="number__value grad">{n.value}</span>
              <span className="number__label">{n.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <ul className="pillars">
        {highlights.map((item) => (
          <li key={item.title} className="pillar">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
