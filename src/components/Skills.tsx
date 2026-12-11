import Section from './Section';
import SectionHeader from './SectionHeader';

const skillCategories: { category: string; skills: string[] }[] = [
    {
      category: "Android",
      skills: ["Kotlin", "Jetpack Compose", "Android SDK", "Hilt", "Room", "WorkManager", "Coroutines & Flow", "Codemagic CI/CD"],
    },
    {
      category: "Flutter",
      skills: ["Dart", "Riverpod", "BLoC", "GetX", "go_router", "Drift / SQLite", "Dio", "Firebase Messaging", "Maestro E2E"],
    },
    {
      category: "Kotlin Multiplatform",
      skills: ["Compose Multiplatform", "Ktor", "SQLDelight", "Koin", "Kotlin/Native cinterop", "iOS interop (MapKit)"],
    },
    {
      category: "Backend & Database",
      skills: ["FastAPI", "Laravel", "Node.js / Express", "Prisma", "MySQL", "REST API / OpenAPI", "Web scraping (Puppeteer, Playwright)", "PostgreSQL", "Alembic migrations", "Firebase"],
    },
    {
      category: "Web Frontend",
      skills: ["Astro", "React", "Next.js", "Vue.js", "Tailwind CSS"],
    },
    {
      category: "AI & Automation",
      skills: ["OpenCode / OpenChamber", "oh-my-opencode-slim", "Claude Code", "Multi-agent orchestration", "MCP servers", "n8n workflows", "LLM APIs"],
    },
    {
      category: "DevOps & Deployment",
      skills: ["Docker / Compose", "Linux VPS", "Caddy / Nginx", "GitHub Actions", "GitLab CI"],
    },
    {
      category: "Languages & Tools",
      skills: ["Python", "Dart", "TypeScript", "Kotlin", "Java", "PHP", "Git", "Gradle", "Postman", "Figma"],
    },
    {
      category: "Architecture & Practice",
      skills: ["MVVM / MVI", "Clean Architecture", "Offline-first sync", "OpenAPI contracts", "Code review", "Mentoring", "Agile / Scrum"],
    },
    {
      category: "Realtime, Location & IoT",
      skills: ["MQTT (HiveMQ)", "WebSocket", "WebRTC / RTSP", "GPS & Geofencing", "BLE"],
    },
];

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeader eyebrow="Toolbox" title="Skills" intro="What I use week to week, grouped by the work it serves." />

      <div className="skills">
        {skillCategories.map((category) => (
          <div key={category.category} className={category.category === 'Architecture & Practice' ? 'skill skill--wide' : 'skill'}>
            <h3>{category.category}</h3>
            <ul className="chips">
              {category.skills.map((skill) => (
                <li key={skill} className="chip">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
