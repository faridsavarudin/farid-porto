import Section from './Section';
import SectionHeader from './SectionHeader';

const skillCategories: { category: string; skills: string[] }[] = [
    {
      category: "Mobile Development",
      skills: ["Android SDK", "Kotlin Multiplatform", "Jetpack Compose", "Compose Multiplatform", "Flutter", "Android Studio"],
    },
    {
      category: "Backend & Database",
      skills: ["FastAPI", "Laravel", "REST API / OpenAPI", "PostgreSQL", "Alembic migrations", "Node.js", "Firebase", "SQLite"],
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
      category: "Architecture & Libraries",
      skills: ["MVVM / MVI", "Clean Architecture", "Coroutines & Flow", "Hilt / Koin", "Room / SQLDelight", "Ktor", "Riverpod / BLoC / GetX"],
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
          <div key={category.category} className={category.category === 'Architecture & Libraries' ? 'skill skill--wide' : 'skill'}>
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
