'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { FaLaptopCode, FaRobot, FaUserCheck } from 'react-icons/fa';
import Section from './Section';
import SectionHeader from './SectionHeader';

const highlights = [
  {
    icon: FaLaptopCode,
    title: 'Full-Stack & Mobile',
    description:
      'Flutter (Dart) with Riverpod and BLoC, Python / FastAPI and Laravel backends on PostgreSQL, React, Next.js and Astro dashboards with Tailwind CSS, and nine years of native Android in Kotlin.',
  },
  {
    icon: FaRobot,
    title: 'AI-Assisted Development',
    description:
      'Daily work with AI coding agents (OpenCode, OpenChamber, oh-my-opencode-slim, Claude Code) in parallel lanes with clear scopes, plus n8n workflows and LLM APIs. Every AI-generated change is reviewed, debugged and tested before merge.',
  },
  {
    icon: FaUserCheck,
    title: 'End-to-End Ownership',
    description:
      'From schema and API to mobile, web and deployment: Docker Compose on Linux VPS, GitHub Actions and GitLab CI, production debugging and written handover documentation.',
  },
];

export default function About() {
  const reduce = useReducedMotion();

  return (
    <Section id="about">
      <SectionHeader index="01" label="About" title="About Me" />

      <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <h3 className="font-display text-xl font-medium leading-snug text-ink-100">
            Full-stack and mobile engineer, 9 years, building with AI coding agents
          </h3>
          <div className="mt-5 space-y-4 text-[0.975rem] leading-relaxed text-ink-400">
            <p>
              Today I build a government monitoring platform end to end: an offline-first Flutter
              app with Riverpod, a FastAPI backend on PostgreSQL, and a Next.js dashboard with
              Tailwind CSS, all behind a shared OpenAPI contract that CI checks on every change.
              I direct AI coding agents in parallel lanes and review, debug and test every result
              before it is merged.
            </p>
            <p>
              Before that, from 2020 to 2026 I owned the candidate-facing Android app at ASTRNT,
              including its Java-to-Kotlin migration on a live app with no feature freeze, then
              moved into full-stack work: Laravel, React and Vue web apps, a Node.js and
              Playwright job-scraping pipeline that ran weekly in production for a year, and LLM
              integration with model fallback.
            </p>
            <p>
              Earlier mobile work includes four realtime Android systems and a Kotlin Multiplatform
              passenger app for Android and iOS, plus production Flutter apps built with BLoC and
              GetX. I am most useful on failure modes that only show up in production: half-open
              sockets, sync bugs and errors that never raise. Based in Bandung, open to hybrid and
              remote work.
            </p>
          </div>
        </motion.div>

        <motion.ul
          className="divide-y divide-ink-800 border-y border-ink-800"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
        >
          {highlights.map((item, i) => {
            const Icon = item.icon;
            return (
              <li key={item.title} className="flex gap-4 py-5">
                <span className="mono-label pt-1 text-signal-amber">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <Icon className="text-sm text-ink-500" aria-hidden="true" />
                    <h4 className="font-medium text-ink-100">{item.title}</h4>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-400">
                    {item.description}
                  </p>
                </div>
              </li>
            );
          })}
        </motion.ul>
      </div>
    </Section>
  );
}
