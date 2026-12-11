import Section from './Section';
import SectionHeader from './SectionHeader';
import { projects } from '@/data/projects';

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
          <SectionHeader eyebrow="About" title="Built for real-world production" />
        <div className="about__body">
          <p>
            I’m Farid Savarudin, an Android and mobile developer based in the Bandung–Cimahi
            area of Indonesia, available for remote collaboration. My work spans native Android
            engineering with Kotlin and Jetpack Compose, Flutter development, Kotlin Multiplatform
            for Android and iOS, and full-stack development with Python, FastAPI, PostgreSQL and Next.js.
          </p>
          <p>
            Today I’m building a government monitoring platform end to end: an offline-first
            field app, backend APIs, and a web dashboard connected through a CI-checked OpenAPI contract.
          </p>
          <p>
            At ASTRNT, I owned the candidate-facing Android app from 2020 to 2026,
            including its Java-to-Kotlin migration without freezing feature delivery.
          </p>
          <p>
            My focus is reliability beyond the happy path: recovering connections, keeping offline
            data in sync, and diagnosing failures that don’t surface as errors.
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

    </Section>
  );
}
