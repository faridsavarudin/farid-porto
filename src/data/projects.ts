export type Device = 'phone' | 'tablet' | 'browser';

export interface Screen {
  label: string;
  device: Device;
  /** Set at build time by resolveScreens() when /public/projects/<slug>/screen-N.(png|webp|jpg) exists. */
  src?: string;
  still?: string;
}

export interface ProjectDetail {
  title: string;
  dateRange: string;
  company: string;
  description: string;
  highlights: string[];
  challenges: string[];
  impact: string;
  technologies: string[];
  duration: string;
  role: string;
  /** Folder name under /public/projects. */
  slug: string;
  /** Optional short card heading; the full title stays available to screen readers and in the details label. */
  shortName?: string;
  shortTag?: string;
  /** OKLCH hue for the placeholder surface. */
  hue: number;
  layout: 'phones' | 'browser-phones' | 'cascade';
  screens: Screen[];
  /** Filter tabs this project appears under. */
  tracks: Track[];
}

export type Track = 'Android' | 'Flutter' | 'KMP' | 'Full-Stack';
export const tracks: Track[] = ['Android', 'Flutter', 'KMP', 'Full-Stack'];

/** One project per track, shown first. */
export const featured = ['gov-construction-monitoring', 'xora-connect', 'xora-pis', 'seo-pulse'];

// slug is kept in the call as documentation of where screen-N files go: /public/projects/<slug>/screen-N.png
const shots = (_slug: string, list: [string, Device][]): Screen[] => list.map(([label, device]) => ({ label, device }));

export const projects: ProjectDetail[] = [
{
  title: "NuCoin — Zisnu Koin Donation Management",
  dateRange: "Nov 2022 - Apr 2023",
  company: "Zisnu Koin",
  description: "Native Android app for managing kotak infak, donor records and coin collection transactions. Includes donation entry, deposit tracking, QR scanning and account management. Screens use illustrative sample data; dates reflect repository history.",
  highlights: ["Donor management and kotak infak collection workflows", "Setor Koin forms with period, nominal amount, payment method and notes", "QR scanning and generation, Firebase messaging, Crashlytics and Sentry integration"],
  challenges: ["Coordinating donor records, collection amounts and transaction status across screens", "Supporting camera and storage permissions for field workflows"],
  impact: "Brings donor records, coin collection entry and deposit history into one Android application.",
  technologies: ["Kotlin", "Android SDK", "ViewBinding", "Retrofit", "Coroutines", "Paging 3", "Firebase", "Sentry"],
  duration: "Repository activity: 6 months",
  role: "Android Developer",
  slug: "nucoin",
  hue: 145,
  layout: "phones",
  tracks: ["Android"],
  screens: shots("nucoin", [["Collection dashboard", "phone"], ["Donor selection", "phone"], ["Transactions & profile", "phone"]])
},
{
  title: "SEO Pulse — Astro + FastAPI + PostgreSQL + n8n",
  dateRange: "Dec 2026",
  company: "Personal project (github.com/faridsavarudin/seo-pulse)",
  description: "SEO metrics dashboard on a Linux VPS: a FastAPI and PostgreSQL API, an Astro / TypeScript frontend behind a Caddy reverse proxy, GitHub Actions CI with SSH deploy, and a daily n8n workflow that asks an LLM for a short summary of the metrics. The data shown is sample data.",
  highlights: [
    "FastAPI, SQLAlchemy and Alembic migrations with token-protected writes, covered by pytest",
    "Astro and TypeScript frontend served through Caddy, which also reverse-proxies the API",
    "Four containers (database, API, web, n8n) managed with Docker Compose on Ubuntu",
    "GitHub Actions runs lint, tests, Astro check and build on every push, then deploys over SSH with a dedicated deploy key",
    "Daily n8n workflow (schedule plus webhook) that reads the metrics, asks an LLM through an OpenAI-compatible endpoint for a three-point summary that flags drops, and saves it through the API"
  ],
  challenges: [
    "Keeping the n8n editor off the public internet while the workflow still reaches the API",
    "Making the LLM endpoint configurable so the same workflow runs against any OpenAI-compatible gateway",
    "Running Postgres, the API, Caddy and n8n comfortably on a small VPS"
  ],
  impact: "A small but complete pipeline from schema to deployment: push to main, CI passes, the server updates itself, and the dashboard shows a fresh AI-written summary each morning.",
  technologies: ["Python", "FastAPI", "PostgreSQL", "Alembic", "Astro", "TypeScript", "Docker Compose", "Caddy", "GitHub Actions", "n8n", "LLM API"],
  duration: "1 week",
  role: "Solo project",
  slug: "seo-pulse",
  tracks: ['Full-Stack'],
  hue: 165,
  layout: "cascade",
  screens: shots("seo-pulse", [["Metrics dashboard", "browser"], ["AI daily summary", "browser"], ["Metric trend", "browser"]])
},
{
  title: "Government Construction Monitoring Platform",
  dateRange: "Sep 2026 - Dec 2026",
  company: "Government project (client name withheld)",
  description: "Full-stack platform for monitoring field construction progress: an offline-first Flutter mobile app, a FastAPI backend on PostgreSQL / PostGIS, and a Next.js dashboard with Tailwind CSS, developed with an AI-assisted workflow.",
  highlights: [
    "Flutter (Dart) app with Riverpod, go_router and Drift storage: geofenced check-in, offline map tiles, photo evidence, signature capture and FCM push notifications, with dev / staging / prod flavors",
    "FastAPI backend on a modular Clean Architecture over PostgreSQL / PostGIS, Redis, Celery and MinIO, with Alembic schema migrations",
    "Delta-sync API that keeps the offline-first app consistent with the server",
    "Next.js, TypeScript and Tailwind CSS dashboard screens for verification and evidence review",
    "Shared OpenAPI contract checked in CI across mobile, web and backend; Docker Compose and GitLab CI gates (ruff, mypy, pytest, Semgrep)",
    "AI-assisted workflow: OpenCode, OpenChamber and the oh-my-opencode-slim orchestrator run parallel specialist agents with non-overlapping scopes, AGENTS.md rules and OpenSpec proposals; every change is reviewed, linted and tested before merge"
  ],
  challenges: [
    "A sync bug where changed records never reached the mobile app, traced to a missing timestamp update and fixed with an end-to-end test",
    "Keeping mobile, web and backend consistent through one OpenAPI contract",
    "Directing several AI agents in parallel without overlapping edits"
  ],
  impact: "One consistent system across mobile, web and API, where AI agents speed up delivery and human review, strict CI and an end-to-end test keep the quality bar.",
  technologies: ["Flutter", "Dart", "Riverpod", "Python", "FastAPI", "PostgreSQL / PostGIS", "Next.js", "TypeScript", "Tailwind CSS", "Docker Compose", "GitLab CI", "OpenCode"],
  duration: "4 months",
  role: "Flutter & Full-Stack Developer",
  shortName: "Construction Monitoring",
  shortTag: "Government platform · Flutter + FastAPI + Next.js",
  slug: "gov-construction-monitoring",
  tracks: ['Flutter', 'Full-Stack'],
  hue: 275,
  layout: "browser-phones",
  screens: shots("gov-construction-monitoring", [["PPK workspace", "browser"], ["Sign in", "phone"], ["Create report", "phone"], ["Field report", "phone"]])
},
{
  title: "XORA Connect — Kotlin Multiplatform Passenger App",
  dateRange: "Feb 2026 - Aug 2026",
  company: "Agora Techno Solution (Contract)",
  description: "Compose Multiplatform passenger app (Android + iOS) for a city transit network — route and stop browsing, journey planning, service-disruption notifications and issue reporting — shipped at ~89% shared code across 9 Gradle modules. Sole engineer.",
  highlights: [
    "Delivered ~89% shared code across 9 modules with Compose Multiplatform, Ktor, SQLDelight and Koin — four of five feature modules entirely common",
    "Built realtime vehicle tracking over WebSocket with auto-reconnect",
    "Fixed a class of failure where the socket reports healthy but delivers nothing — Ktor ping interval, a 90-second stall watchdog and cancellation-aware reconnect",
    "Wrote ~955 lines of Kotlin/Native iOS interop, including a 610-line MapKit map via UIKitView and cinterop where no multiplatform map library exists",
    "Integrated Keycloak (OIDC) authentication"
  ],
  challenges: [
    "No multiplatform map library — the iOS map had to be hand-written against MapKit through cinterop",
    "Half-open WebSockets that send no FIN, freezing the vehicle markers until the app is killed",
    "Keeping four of five feature modules fully common without platform leakage"
  ],
  impact: "A single Kotlin codebase serving both platforms with a native map on each, and a realtime layer that recovers on its own instead of needing an app restart. Kotlin throughout; not native Swift development.",
  technologies: ["Kotlin Multiplatform", "Compose Multiplatform", "Ktor", "SQLDelight", "Koin", "WebSocket", "Kotlin/Native cinterop", "MapKit", "Keycloak / OIDC"],
  duration: "7 months",
  role: "Sole Engineer",
  slug: "xora-connect",
  tracks: ['KMP', 'Android'],
  hue: 235,
  layout: "phones",
  screens: shots("xora-connect", [["Route browsing", "phone"], ["Journey planner", "phone"], ["Live vehicle map", "phone"]])
},
{
  title: "LOCO — Train Driver Console (Proof of Concept)",
  dateRange: "Feb 2026 - Aug 2026",
  company: "Agora Techno Solution (Contract)",
  description: "Proof-of-concept cab app for train drivers (masinis) on an Android tablet. Runs for the length of a shift, streams GPS telemetry to the operations control centre, warns the driver of upcoming track waypoints and crossings ahead, and shows live track-side camera feeds. Sole engineer.",
  highlights: [
    "Built on Clean Architecture + MVI with Jetpack Compose, Hilt, Room and DataStore",
    "Led a live transport migration from REST/WebSocket to MQTT (HiveMQ), defining the shared topic / payload / acknowledgement contract with the control centre",
    "Rolled the migration out behind layered feature flags so the running operational path was never interrupted",
    "Integrated live track-side camera streams over RTSP/HLS and WebRTC",
    "Designed offline durability for telemetry — a Room buffer with mutex-serialised sync that observes network state and broker acknowledgement separately"
  ],
  challenges: [
    "A checkpoint-skip failure where the train passed several waypoints between two GPS ticks in battery-saving mode",
    "Keeping a safety-critical path alive during a transport-layer migration",
    "Half-open connections that report healthy while delivering nothing"
  ],
  impact: "Shipped the proof of concept, replacing nearest-versus-next waypoint logic with a greedy sweep over unpassed waypoints plus sequential-inversion detection, and delivered a working on-board telemetry and warning system on MQTT with no interruption to the operational path.",
  technologies: ["Kotlin", "Jetpack Compose", "MVI", "Clean Architecture", "Hilt", "Room", "DataStore", "MQTT (HiveMQ)", "WebRTC", "RTSP/HLS"],
  duration: "7 months",
  role: "Sole Android Engineer",
  slug: "locoandroid",
  tracks: ['Android'],
  hue: 160,
  layout: "cascade",
  screens: shots("locoandroid", [["Driver console", "tablet"], ["Waypoint warnings", "tablet"], ["Advanced monitoring", "tablet"]])
},
{
  title: "JPL Monitor — Level Crossing Monitor (Proof of Concept)",
  dateRange: "Feb 2026 - Aug 2026",
  company: "Agora Techno Solution (Contract)",
  description: "Proof-of-concept app for the keeper on duty at a railway level crossing (penjaga palang pintu). Installed at the crossing post, it consumes approaching-train telemetry over a shared MQTT contract and drives the alarm, siren and barrier controls, alongside a camera and an on-site AI object-detection feed. Sole engineer.",
  highlights: [
    "Built on MVVM with a StateFlow / SharedFlow event bus, Jetpack Compose and multi-module Hilt DI",
    "Consumed the same MQTT contract as LOCO — subscribing to train telemetry and replying with acknowledgements",
    "Implemented generation-guarded reconnect so a stale reconnect cannot silently overwrite the live subscription",
    "Wired alarm, siren and barrier control plus an RTSP camera feed and an on-site AI object-detection feed"
  ],
  challenges: [
    "cleanStart broker sessions that drop every subscription on reconnect — telemetry stops silently while indicators stay green",
    "Coordinating one payload and acknowledgement contract across two independent apps"
  ],
  impact: "A reliable crossing monitor that stays in sync with on-board telemetry and fails loudly rather than silently when the connection drops.",
  technologies: ["Kotlin", "Jetpack Compose", "MVVM", "StateFlow / SharedFlow", "Hilt", "MQTT (HiveMQ)", "RTSP"],
  duration: "7 months",
  role: "Sole Android Engineer",
  slug: "jplmonitor",
  tracks: ['Android'],
  hue: 60,
  layout: "cascade",
  screens: shots("jplmonitor", [["Crossing post", "tablet"], ["Train alarm", "tablet"], ["Notification history", "tablet"]])
},
{
  title: "Xora PIS — On-Board Passenger Information Unit",
  dateRange: "Feb 2026 - Aug 2026",
  company: "Agora Techno Solution (Contract)",
  description: "Tablet unit mounted inside the vehicle that drives automatic stop announcements and an LED destination board from GPS. 100% Jetpack Compose, MVVM with an event-bus architecture. Live on operating routes. Sole engineer.",
  highlights: [
    "Built a GPS geofencing and announcement engine with a three-radius event model (approaching / arriving / exit)",
    "Hybrid audio pipeline — 48 pre-recorded assets primary with native TTS fallback and loudness correction",
    "Drove an LED destination board over a custom HTTP protocol discovered by UDP broadcast",
    "Designed a directional anti-reverse gate that suppresses announcements when the vehicle travels the wrong way while still guaranteeing forward progress",
    "Dual-transport telemetry — REST for trip history plus HiveMQ MQTT5 for live tracking"
  ],
  challenges: [
    "A one-shot geofence exit latch that would strand the vehicle permanently at a stop if an event were simply discarded",
    "GPS fixes that drop speed to zero on WiFi / cell, breaking ETA",
    "Changing GPS frequency without restarting the foreground service or cancelling collection"
  ],
  impact: "Announcements that stay correct when the vehicle reverses or crawls between adjacent stops, and an adaptive GPS interval that never restarts the service. Deployed on live operating routes.",
  technologies: ["Kotlin", "Jetpack Compose", "MVVM", "Geofencing", "FusedLocationProvider", "MQTT5 (HiveMQ)", "TextToSpeech", "Foreground Service", "UDP Discovery"],
  duration: "7 months",
  role: "Sole Android Engineer",
  slug: "xora-pis",
  tracks: ['Android'],
  hue: 330,
  layout: "cascade",
  screens: shots("xora-pis", [["Stop announcement", "tablet"], ["Route progress", "tablet"]])
},
{
  title: "ASTRNT Dashboard — Recruiter Platform (Next.js + Laravel)",
  dateRange: "Apr 2026 - Aug 2026",
  company: "PT Astronaut Teknologi Indonesia (ASTRNT)",
  description: "Recruiter-facing dashboard of the ASTRNT hiring platform (Next.js 16, React 19, TypeScript, Prisma on MySQL) together with its Laravel API. I worked across both codebases on AI-assisted matching and scoring, the migration to a new data architecture, job publishing, and performance fixes. The candidate data shown is test data.",
  highlights: [
    "ASTRNT Recommends: fixed silent correctness bugs in the talent-matching pipeline (an INNER JOIN that dropped unscored candidates, a hardcoded NULL auto-score, a missing assessment-pending stage) and added a data-completeness gate that suppresses match scores when candidate or job data is insufficient",
    "Assessment intelligence: English Fluency auto-scoring with real-data end-to-end coverage, RIASEC scoring, revised psychometric norm calculation with unit tests, and a regression suite that detects calculation errors early",
    "Dual-database migration: mirrored jobs, competency frameworks, CV parsing and candidate feedback into the new architecture through a prisma-new namespace while the old schema stayed live",
    "AI services: Gemini 3 migration, a prompt registry, 503 model fallback across every AI call-site, and AI-generated competencies and scoring matrices from interview questions",
    "Job publishing to partner job boards and university career portals (segment types, channels); cut candidate-list load time on high-volume jobs with query and pagination fixes",
    "Cypress end-to-end and smoke suites, login tracking, and CV de-duplication on import and in the Documents tab"
  ],
  challenges: [
    "Finding bugs that produced wrong rankings without raising any error, by tracing data end to end from SQL to UI",
    "Writing to two schemas at once during the migration without the mirrors drifting (utf8mb4, owner and namespace mismatches)",
    "Keeping AI generation usable when the model provider is overloaded"
  ],
  impact: "More defensible candidate recommendations and assessment scores, a new data architecture reached without a freeze, and 42 tickets closed across the Recommends, Assessment, Competency and Platform capabilities in one period.",
  technologies: ["Next.js", "React", "TypeScript", "Prisma", "MySQL", "Laravel", "PHP", "Gemini API", "OpenAI API", "Vitest", "Cypress", "Tailwind CSS"],
  duration: "5 months",
  role: "Full-Stack Developer",
  shortName: "ASTRNT Dashboard",
  shortTag: "Recruiter platform · Next.js + Laravel",
  slug: "astrnt-recruiter-dashboard",
  tracks: ['Full-Stack'],
  hue: 255,
  layout: "cascade",
  screens: shots("astrnt-recruiter-dashboard", [["Sign in", "browser"], ["Applicants with filter panel", "browser"], ["Column picker with competency and AI columns", "browser"], ["Brand color settings", "browser"]])
},
{
  title: "Job Ingestion Service — Node.js + Puppeteer + Playwright",
  dateRange: "Jun 2025 - Jan 2026",
  company: "PT Astronaut Teknologi Indonesia (ASTRNT)",
  description: "Backend service that collects entry-level job postings from several public sources in Indonesia and the Philippines, normalizes and validates them, and submits them to the platform's Laravel API, where an AI step fills in missing company data. REST-triggered, with a daily batch runner.",
  highlights: [
    "Consolidated a set of one-off scripts into one Express service with a shared payload format, one endpoint per source and country, and a daily batch run",
    "Per-source collection strategy: Puppeteer for client-rendered pages, Playwright where stricter automation detection applies, with randomized delays, keyword sweeps and pagination",
    "Ran sources in parallel batches, cutting a full run from about 8-9 hours to 2-4 hours; trimmed pages per keyword where extra pages only added duplicates",
    "Validation before submission: minimum description length, valid company URL and logo, salary fields, duplicate and already-registered-company checks, blocked external-apply domains",
    "Extended the Laravel insert endpoint so AI enrichment (company description, location, industry, job title) happens in one call instead of four, with country-specific timezone and language settings",
    "Wrote the service README and a module specification (inputs, outputs, rules, error states, performance notes) for the team"
  ],
  challenges: [
    "Sources that render client-side, rate-limit or detect automation, handled with a per-source strategy and sequential runs where needed",
    "Inconsistent listing data: missing logos, empty descriptions, descriptions that are just the company name",
    "Keeping hours-long collection runs recoverable when one source fails mid-run"
  ],
  impact: "A single maintainable service replaced several scripts and keeps the platform supplied with validated, de-duplicated listings in two countries, with far less manual cleanup.",
  technologies: ["Node.js", "Express", "Puppeteer", "Playwright", "Axios", "Laravel API", "Gemini API", "REST"],
  duration: "7 months",
  role: "Backend Developer",
  shortName: "Job Ingestion Service",
  shortTag: "ASTRNT backend · Node.js + Puppeteer + Playwright",
  slug: "astrnt-job-scraper",
  tracks: ['Full-Stack'],
  hue: 150,
  layout: "cascade",
  screens: shots("astrnt-job-scraper", [["Server startup and endpoints", "browser"], ["Validation summary", "browser"], ["Parallel collection run", "browser"]])
},
{
  title: "ASTRNT Video Interview Platform",
  dateRange: "Nov 2020 - Aug 2026",
  company: "PT Astronaut Teknologi Indonesia • Bandung (Hybrid)",
  description: "Enterprise video interview platform SDK and application development, enabling seamless asynchronous recruitment solutions for companies worldwide. Built and maintained critical Android infrastructure serving thousands of users.",
  highlights: [
    "Designed and implemented complete Android CI/CD pipeline using Codemagic for automated builds, testing, and distribution",
    "Built and maintained ASTRNT Android SDKs with comprehensive documentation for internal and external developers",
    "Led migration of legacy Java codebase to Kotlin, improving code readability and null-safety across all active modules",
    "Stabilized video processing pipeline by refactoring media workflows and optimizing asynchronous execution",
    "Enhanced background processing reliability for large media uploads with robust execution strategies",
    "Systematically improved application performance through debugging, optimization, and clean code standards"
  ],
  challenges: [
    "Complex video transcoding and compression optimization",
    "Maintaining SDK compatibility across multiple Android versions",
    "Preventing interrupted background tasks and inconsistent states",
    "Legacy codebase modernization without breaking existing integrations"
  ],
  impact: "Significantly reduced manual release effort, deployment risk, and video-related production failures. Enabled faster SDK adoption and improved overall application stability for enterprise clients.",
  technologies: ["Kotlin", "RxJava2", "Retrofit", "Dagger Hilt", "Firebase", "Realm", "CameraView", "WorkManager", "Glide", "Sentry", "Codemagic CI/CD"],
  duration: "~6 years",
  role: "Android Developer (scope later expanded to full-stack)",
  slug: "astrnt-video-interview",
  tracks: ['Android', 'Full-Stack'],
  hue: 290,
  layout: "phones",
  screens: shots("astrnt-video-interview", [["Enter code", "phone"], ["Section overview", "phone"], ["Multiple-choice question", "phone"], ["Video recording", "phone"]])
},
{
  title: "AwalKarir — Job & Internship Marketplace (Nuxt)",
  dateRange: "Sep 2025 - Jun 2026",
  company: "PT Astronaut Teknologi Indonesia (ASTRNT)",
  description: "Nuxt 2 marketplace for Indonesian fresh graduates at awalkarir.id: job and internship listings, courses, career events, employer postings and self-assessment, with an ASTRNT-powered interview-academy entry point. I worked on the frontend across releases POP-0.9.x.",
  highlights: [
    "Maintained job, course and event pages in a Vue 2 / BootstrapVue app with Nuxt 2 routing and Vuex state",
    "Worked on auth and account flows — login, email verification, profile and education data",
    "Built career self-assessment pages and the ASTRNT interview-academy registration path",
    "Fixes around canonical URLs, SEO metadata and release merges across the 0.9.x line"
  ],
  challenges: [
    "Touching a large shared marketplace codebase (also used for other branded portals) without regressing their flows",
    "Keeping server-rendered pages SEO-sound while adding client-side auth and assessment flows"
  ],
  impact: "Kept the live job marketplace shipping through 0.9.x releases, including account and self-assessment features used by fresh-graduate job seekers.",
  technologies: ["Nuxt 2", "Vue 2", "BootstrapVue", "Vuex", "Axios", "SCSS", "Socket.IO", "Sentry"],
  duration: "10 months",
  role: "Frontend Developer",
  slug: "awalkarir",
  tracks: ['Full-Stack'],
  hue: 80,
  layout: "cascade",
  screens: shots("awalkarir", [["Landing page", "browser"], ["Career expo event", "browser"], ["Self-assessment", "browser"]])
},
{
  title: "CDC UI — Career Development Center Portal (Nuxt)",
  dateRange: "Oct 2025 - Jan 2026",
  company: "ASTRNT • Universitas Indonesia",
  description: "Career portal for Universitas Indonesia students and alumni at cdc.ui.ac.id, built from the same Nuxt 2 marketplace codebase with CDC-UI branding: job search, company pages, graduate and employer registration, and an ASTRNT interview entry point.",
  highlights: [
    "Applied the CDC-UI visual identity (black and yellow) over the shared marketplace frontend",
    "Worked on the job search, company and about pages, plus graduate and employer login",
    "Release merges through the CDC-0.7.x line and content updates such as hiding the contact page"
  ],
  challenges: [
    "Keeping a second branded portal in sync with the same upstream marketplace codebase",
    "Auditing which shared pages and links should stay visible for a university audience"
  ],
  impact: "Delivered the branded CDC-UI portal on top of the existing marketplace frontend, live for UI students and employers.",
  technologies: ["Nuxt 2", "Vue 2", "BootstrapVue", "Vuex", "Axios", "SCSS"],
  duration: "4 months",
  role: "Frontend Developer",
  slug: "cdc-ui",
  tracks: ['Full-Stack'],
  hue: 95,
  layout: "cascade",
  screens: shots("cdc-ui", [["Landing page", "browser"], ["About CDC-UI", "browser"], ["Log in", "browser"]])
},
{
  title: "SPBE Tata Kelola — E-Government Governance App (Flutter)",
  dateRange: "Oct 2022 - Dec 2023",
  company: "Codelite (Freelance) • Kementerian PANRB",
  description: "Flutter app for Indonesia's national e-government (SPBE) governance platform: the multi-stage SPBE maturity self-assessment (TAUVAL) with operator, supervisor and reviewer roles, plus agency, work-unit, user and role administration. Android and iOS, BLoC architecture, Dio REST client.",
  highlights: [
    "Built the TAUVAL assessment flow: maturity-index forms per domain, aspect and indicator, general questions, stage progression and evaluation status across seven stages",
    "Admin surface: agency, work-unit, user and role management (CRUD) with role-based menu visibility",
    "Evidence document upload and delete, strategic-plan and recommendation screens, remote image loading and url_launcher integration",
    "Android release setup (flavors, keystore) and an iOS captcha fix; base-URL and routing fixes on the companion risk-management (ManRisk) app",
    "Worked in a multi-developer BLoC codebase with staged, dev and production entry points"
  ],
  challenges: [
    "Keeping a multi-role, multi-stage assessment consistent on the client when each role sees a different subset of the same form",
    "Validating long evidence forms (word limits, required files) without blocking reviewers who only need to read"
  ],
  impact: "Shipped the mobile assessment and administration flows used by government agencies to submit and review their SPBE maturity evaluation.",
  technologies: ["Flutter", "Dart", "BLoC", "Dio", "Firebase", "Syncfusion Charts", "url_launcher", "file_picker"],
  duration: "15 months",
  role: "Flutter Developer, Freelance",
  shortName: "SPBE Tata Kelola",
  shortTag: "E-government governance app · Flutter",
  slug: "spbe-tata-kelola",
  tracks: ['Flutter'],
  hue: 20,
  layout: "phones",
  screens: shots("spbe-tata-kelola", [["Sign in", "phone"], ["Main menu", "phone"], ["TAUVAL assessment", "phone"]])
},
{
  title: "SIDIK Mobile — Asset Inventory & Distribution",
  dateRange: "Oct 2023 - Jan 2024",
  company: "Agora Techno Solution (Contract)",
  description: "Kotlin Android app for asset inventory and distribution, run on landscape field tablets, \"Inventarisasi dan Distribusi\": QR-code asset lookup, condition reporting (serviceable, rusak ringan, rusak berat, unserviceable), distribution and delivery tracking, and Mapbox location views.",
  highlights: [
    "Dashboard summarising asset counts by condition, built on a Navigation Component + Hilt architecture",
    "QR scanner flow (code-scanner) for looking up assets from their label",
    "Asset condition and distribution forms, delivery and history screens, and a live Mapbox map",
    "Retrofit + RxJava data layer with EasyCam photo capture and Glide image handling"
  ],
  challenges: [
    "Working with a compact, fast-moving Kotlin codebase (Hilt, Navigation) where screens share one dashboard shell",
    "Getting camera, QR scanning and location permission flows right on a wide range of field devices"
  ],
  impact: "Field staff could scan an asset, record its condition and follow its distribution from a single Android app.",
  technologies: ["Kotlin", "Android SDK", "Hilt", "Navigation Component", "Retrofit", "RxJava", "Mapbox", "CodeScanner", "Glide"],
  duration: "4 months",
  role: "Android Developer",
  slug: "sidikmobile",
  tracks: ['Android'],
  hue: 30,
  layout: "cascade",
  screens: shots("sidikmobile", [["Sign in", "tablet"], ["Asset dashboard", "tablet"], ["QR scanner", "tablet"]])
},
{
  title: "Islamic Mind — Flutter E-Learning App",
  dateRange: "Aug 2022 - Oct 2022",
  company: "Kartala Digital (Freelance)",
  description: "Islamic-studies e-learning app built in Flutter — quizzes, assessments, video lessons and in-app payment, on a GetX-based architecture. Freelance work alongside a full-time Android role.",
  highlights: [
    "Built settings, profile-summary and confirmation-dialog screens",
    "Implemented dynamic chart coloring for quiz-result visualizations with fl_chart",
    "Worked inside an existing GetX/modules architecture (assessment, learn, quiz, payment) shared with the rest of the team"
  ],
  challenges: [
    "Picking up a GetX-based codebase distinct from the BLoC pattern used on other Flutter work",
    "Shipping polished UI screens (charts, dialogs) against an existing design and module structure"
  ],
  impact: "Shipped user-facing settings, profile and quiz-result screens for an active e-learning product.",
  technologies: ["Flutter", "Dart", "GetX", "fl_chart", "Pusher"],
  duration: "3 months",
  role: "Flutter Developer, Freelance",
  slug: "islamic-mind",
  tracks: ['Flutter'],
  hue: 175,
  layout: "phones",
  screens: shots("islamic-mind", [["Assessment result", "phone"], ["Home", "phone"], ["Quiz question", "phone"]])
},
{
  title: "Tomaas — Toyota TMMIN Employee Transport",
  dateRange: "Mar 2021 - Apr 2021",
  company: "Mobito (devsquad-id)",
  description: "Kotlin Android app for Toyota Motor Manufacturing Indonesia employee transport: book a car or shuttle seat, pick a vehicle and pickup point, follow the trip on a live map, and chat with the driver in the app. Sign-in supports both email and company LDAP.",
  highlights: [
    "Booking flow from new trip through vehicle choice (capacity, plate, price) to trip detail",
    "LDAP login alongside the regular email/password login",
    "Live location tracking screen and passenger/driver chat on the Chat SDK (Firebase)",
    "Trip history, driver trip management and passenger registration screens"
  ],
  challenges: [
    "Working on a shared Kotlin codebase with both passenger and driver flows in one app",
    "Handling location updates and chat in a corporate-network environment"
  ],
  impact: "Shipped the booking, LDAP login and live-tracking screens used by TMMIN employees for daily transport.",
  technologies: ["Kotlin", "Android SDK", "Retrofit", "RxJava", "Chat SDK", "Firebase", "SmartLocation", "Glide"],
  duration: "2 months",
  role: "Android Developer",
  slug: "tomaas",
  tracks: ['Android'],
  hue: 15,
  layout: "phones",
  screens: shots("tomaas", [["Log in", "phone"], ["Home", "phone"], ["Choose car", "phone"]])
},
{
  title: "Ars. - AR/VR Media Platform",
  dateRange: "Jan 2019 - Dec 2020",
  company: "Ars.",
  description: "AR/VR media platform enabling creators and brands to present projects, portfolios, and products with immersive experiences. Developed the simplest way to publish limitless possibilities combining augmented reality, virtual reality, stop motion, images, and videos.",
  highlights: [
    "Built innovative AR/VR content publishing platform",
    "Implemented seamless integration of multiple media types (AR, VR, stop motion, images, videos)",
    "Created intuitive content creation and management interface",
    "Developed cross-platform compatibility for AR/VR experiences"
  ],
  challenges: [
    "Complex AR/VR rendering optimization",
    "Multi-format media integration and synchronization",
    "Performance optimization for resource-intensive AR/VR content"
  ],
  impact: "Enabled creators and brands worldwide to showcase their work through immersive AR/VR experiences, revolutionizing digital portfolio presentation.",
  technologies: ["Android", "ARCore", "OpenGL", "Media Processing", "3D Graphics"],
  duration: "2 years",
  role: "Mobile Application Developer",
  slug: "ars-ar-vr",
  tracks: ['Android'],
  hue: 5,
  layout: "phones",
  screens: shots("ars-ar-vr", [["Featured post", "phone"], ["New upload", "phone"], ["Sign in", "phone"], ["Home feed", "phone"]])
},
{
  title: "CeriTech — Smart Coffee Monitoring",
  dateRange: "Jan 2020 - Apr 2023",
  company: "Kartala Digital",
  description: "Android app for coffee fermentation and drying. CeriFer and CeriGar devices stream pH, temperature, light, bean moisture and MC readings into charts, with process history, device pairing, alarms and product/bean records.",
  highlights: [
    "Live measurement graphs in MPAndroidChart with All / 1 hour / 1 day / 7 days / 15 days ranges and PDF export",
    "CeriFer (fermentation) and CeriGar (drying) dashboards with ongoing-process counts",
    "Device list and connection state, alarm scheduling, and drying/fermentation history",
    "Product and green-bean records, login/forgot-password flows, and a custom SpaceNavigationView bottom bar"
  ],
  challenges: [
    "Plotting several sensor series (pH, T, light, bean, MC) readably on a phone chart",
    "Keeping long-lived device connections and history screens usable across Android versions"
  ],
  impact: "Gave coffee producers a phone-side view of fermentation and drying runs instead of manual readings, with exportable charts.",
  technologies: ["Java", "Kotlin", "Android SDK", "MPAndroidChart", "Retrofit", "RxJava", "Glide", "Firebase"],
  duration: "~3 years",
  role: "Android Developer",
  slug: "ceritech",
  tracks: ['Android'],
  hue: 265,
  layout: "phones",
  screens: shots("ceritech", [["Log in", "phone"], ["Home", "phone"], ["Measurement graph", "phone"]])
},
{
  title: "kendali — Enterprise Workflow App (Flutter)",
  dateRange: "Sep 2020 - Oct 2020",
  company: "Codelite (Freelance)",
  description: "Flutter enterprise workflow app covering approvals, e-signature PDF signing, in-app video meetings, chat, and attendance/location tracking. Contributed to a multi-developer BLoC codebase, freelance alongside a full-time Android role.",
  highlights: [
    "Built registration, forgot-password and change-password flows",
    "Implemented calendar and event-scheduling features",
    "Contributed UI features (icons, quick actions, admin-only visibility rules) to two related apps on the same codebase and team — presisi and an internal Flutter boilerplate"
  ],
  challenges: [
    "Landing auth and scheduling features inside a large, multi-developer BLoC codebase without regressing existing modules",
    "Coordinating with a fast-moving freelance team across several related app variants"
  ],
  impact: "Delivered working auth and scheduling flows for an enterprise workflow app used internally by client teams.",
  technologies: ["Flutter", "Dart", "BLoC", "Firebase", "Hive", "Agora RTC"],
  duration: "2 months",
  role: "Flutter Developer, Freelance",
  slug: "kendali",
  tracks: ['Flutter'],
  hue: 220,
  layout: "phones",
  screens: shots("kendali", [["Registration", "phone"], ["Sign in", "phone"], ["Dashboard", "phone"]])
},
{
  title: "My Nissan Car - Indomobil Service App",
  dateRange: "Oct 2017 - May 2018",
  company: "PT Dycode Cominfotech Development • Indomobil Nissan",
  description: "Official Indomobil Nissan application providing comprehensive vehicle information and dealer services. Features include service booking, test drive scheduling, spare parts ordering, and complete access to Nissan's dealer network in Indonesia.",
  highlights: [
    "Built complete automotive service management application",
    "Implemented online service and test drive booking system",
    "Developed spare parts ordering and inventory integration",
    "Created dealer locator with comprehensive service information"
  ],
  challenges: [
    "Integration with multiple dealer management systems",
    "Real-time service slot availability management",
    "Complex booking workflow and confirmation system"
  ],
  impact: "Enhanced customer experience for Nissan vehicle owners in Indonesia, streamlining service bookings and providing easy access to dealer services.",
  technologies: ["Android", "API Integration", "Booking System", "Maps", "Push Notifications"],
  duration: "8 months",
  role: "Android Developer",
  slug: "my-nissan-car",
  tracks: ['Android'],
  hue: 25,
  layout: "phones",
  screens: shots("my-nissan-car", [["Service booking", "phone"], ["Dashboard", "phone"], ["Sign in", "phone"]])
}
];

/** Shown large, in this order. Everything else renders as a compact card. */

/** "XORA Connect — Kotlin Multiplatform Passenger App" -> short name plus a descriptor line. */
export function splitTitle(title: string): { name: string; tag?: string } {
  const [name, ...rest] = title.split(/\s[—-]\s/);
  return rest.length ? { name, tag: glue(rest.join(' — ')) } : { name };
}

/** Glues "+" and "·" separators to the word after them so a line never ends on one. */
export const glue = (t: string) => t.replace(/ ([+·]) /g, ' $1\u00a0');
