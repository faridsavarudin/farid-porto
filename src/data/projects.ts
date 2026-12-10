export type Device = 'phone' | 'tablet' | 'browser';

export interface Screen {
  label: string;
  device: Device;
  /** Set at build time by resolveScreens() when /public/projects/<slug>/screen-N.(png|webp|jpg) exists. */
  src?: string;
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
}

// slug is kept in the call as documentation of where screen-N files go: /public/projects/<slug>/screen-N.png
const shots = (_slug: string, list: [string, Device][]): Screen[] => list.map(([label, device]) => ({ label, device }));

export const projects: ProjectDetail[] = [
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
  hue: 165,
  layout: "cascade",
  screens: shots("seo-pulse", [["Metrics dashboard", "browser"], ["AI daily summary", "browser"], ["Metric trend", "browser"]])
},
{
  title: "Government Construction Monitoring Platform",
  dateRange: "Sep 2026 - Present",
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
  duration: "Ongoing",
  role: "Full-Stack Developer",
  shortName: "Construction Monitoring",
  shortTag: "Government platform · Flutter + FastAPI + Next.js",
  slug: "gov-construction-monitoring",
  hue: 275,
  layout: "browser-phones",
  screens: shots("gov-construction-monitoring", [["Verification dashboard", "browser"], ["Geofenced check-in", "phone"], ["Photo evidence", "phone"], ["Offline map", "phone"]])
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
  hue: 235,
  layout: "phones",
  screens: shots("xora-connect", [["Route browsing", "phone"], ["Journey planner", "phone"], ["Live vehicle map", "phone"]])
},
{
  title: "LOCOAndroid — In-Vehicle Driver Tablet",
  dateRange: "Feb 2026 - Aug 2026",
  company: "Agora Techno Solution (Contract)",
  description: "Vehicle-mounted Android tablet used by drivers for the length of a shift. Streams GPS telemetry to an operations control centre, raises proximity warnings for upcoming waypoints and stops, and shows live roadside-camera feeds. Sole engineer.",
  highlights: [
    "Built on Clean Architecture + MVI with Jetpack Compose, Hilt, Room and DataStore",
    "Led a live transport migration from REST/WebSocket to MQTT (HiveMQ), defining the shared topic / payload / acknowledgement contract with the control centre",
    "Rolled the migration out behind layered feature flags so the running operational path was never interrupted",
    "Integrated live roadside camera streams over RTSP/HLS and WebRTC",
    "Designed offline durability for telemetry — a Room buffer with mutex-serialised sync that observes network state and broker acknowledgement separately"
  ],
  challenges: [
    "A checkpoint-skip failure where a vehicle passed several waypoints between two GPS ticks in battery-saving mode",
    "Keeping a safety-critical path alive during a transport-layer migration",
    "Half-open connections that report healthy while delivering nothing"
  ],
  impact: "Replaced nearest-versus-next waypoint logic with a greedy sweep over unpassed waypoints plus sequential-inversion detection, and delivered a working in-vehicle telemetry and warning system on MQTT with no interruption to the operational path.",
  technologies: ["Kotlin", "Jetpack Compose", "MVI", "Clean Architecture", "Hilt", "Room", "DataStore", "MQTT (HiveMQ)", "WebRTC", "RTSP/HLS"],
  duration: "7 months",
  role: "Sole Android Engineer",
  slug: "locoandroid",
  hue: 160,
  layout: "cascade",
  screens: shots("locoandroid", [["Driver console", "tablet"], ["Waypoint warnings", "tablet"], ["Roadside camera", "tablet"]])
},
{
  title: "JPLMonitor — Roadside Monitoring Unit",
  dateRange: "Feb 2026 - Aug 2026",
  company: "Agora Techno Solution (Contract)",
  description: "Android unit installed at fixed roadside monitoring posts. Consumes approaching-vehicle telemetry over a shared MQTT contract and drives alarm, siren and barrier control, alongside a camera and an on-site AI object-detection feed. Sole engineer.",
  highlights: [
    "Built on MVVM with a StateFlow / SharedFlow event bus, Jetpack Compose and multi-module Hilt DI",
    "Consumed the same MQTT contract as LOCOAndroid — subscribing to vehicle telemetry and replying with acknowledgements",
    "Implemented generation-guarded reconnect so a stale reconnect cannot silently overwrite the live subscription",
    "Wired alarm, siren and barrier control plus an RTSP camera feed and an on-site AI object-detection feed"
  ],
  challenges: [
    "cleanStart broker sessions that drop every subscription on reconnect — telemetry stops silently while indicators stay green",
    "Coordinating one payload and acknowledgement contract across two independent apps"
  ],
  impact: "A reliable roadside monitoring unit that stays in sync with in-vehicle telemetry and fails loudly rather than silently when the connection drops.",
  technologies: ["Kotlin", "Jetpack Compose", "MVVM", "StateFlow / SharedFlow", "Hilt", "MQTT (HiveMQ)", "RTSP"],
  duration: "7 months",
  role: "Sole Android Engineer",
  slug: "jplmonitor",
  hue: 60,
  layout: "cascade",
  screens: shots("jplmonitor", [["Monitoring post", "tablet"], ["Barrier control", "tablet"], ["Detection feed", "tablet"]])
},
{
  title: "obupis — On-Board Passenger Information Unit",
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
  slug: "obupis",
  hue: 330,
  layout: "cascade",
  screens: shots("obupis", [["Stop announcement", "tablet"], ["Destination board", "tablet"]])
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
  hue: 290,
  layout: "phones",
  screens: shots("astrnt-video-interview", [["Interview recording", "phone"], ["Upload progress", "phone"], ["Interview list", "phone"]])
},
{
  title: "Islamic Mind — Flutter E-Learning App",
  dateRange: "Aug 2022 - Oct 2022",
  company: "Islamic Mind (Freelance)",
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
  hue: 175,
  layout: "phones",
  screens: shots("islamic-mind", [["Quiz result chart", "phone"], ["Profile summary", "phone"], ["Settings", "phone"]])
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
  hue: 5,
  layout: "phones",
  screens: shots("ars-ar-vr", [["Content publishing", "phone"], ["AR viewer", "phone"], ["Media library", "phone"]])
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
  hue: 220,
  layout: "phones",
  screens: shots("kendali", [["Registration", "phone"], ["Calendar", "phone"], ["Quick actions", "phone"]])
},
{
  title: "SMARTernak - Livestock Monitoring System",
  dateRange: "Jul 2018 - Mar 2019",
  company: "PT Dycode Cominfotech Development",
  description: "IoT-based livestock monitoring application tracking animal location, movement, weight, and health status. Connected to IoT devices via internet and Bluetooth with AI-powered health analysis for accurate cattle condition assessment.",
  highlights: [
    "Built comprehensive livestock tracking and monitoring system",
    "Integrated IoT devices with real-time data synchronization",
    "Implemented AI-powered health analysis for cattle condition monitoring",
    "Developed location tracking and movement pattern analysis"
  ],
  challenges: [
    "Real-time IoT device communication and data synchronization",
    "AI model integration for health prediction",
    "Battery optimization for continuous monitoring"
  ],
  impact: "Revolutionized livestock management with real-time monitoring, enabling farmers to track health and location of cattle more accurately and efficiently.",
  technologies: ["Android", "IoT", "Bluetooth", "AI/ML", "Real-time Data", "Location Services"],
  duration: "9 months",
  role: "Android Developer",
  slug: "smarternak",
  hue: 140,
  layout: "phones",
  screens: shots("smarternak", [["Livestock map", "phone"], ["Animal health", "phone"], ["Weight tracking", "phone"]])
},
{
  title: "JogjaBike - Smart Bike Sharing Platform",
  dateRange: "Jun 2018 - Dec 2018",
  company: "PT Dycode Cominfotech Development",
  description: "Smart bike-sharing platform for Yogyakarta, Indonesia. Public bicycle lending service with QR-Code access, smart lock integration, live location tracking, and anti-theft system ensuring rider safety and bike security.",
  highlights: [
    "Built complete bike-sharing platform with QR-Code access system",
    "Implemented smart lock integration for secure bike access",
    "Developed real-time GPS tracking and anti-theft security system",
    "Created user-friendly bike rental and return workflow"
  ],
  challenges: [
    "Smart lock integration and reliable unlocking mechanism",
    "Real-time location tracking and geofencing",
    "Anti-theft system implementation"
  ],
  impact: "Provided convenient public transportation solution for Yogyakarta's urban environment, promoting eco-friendly mobility and reducing traffic congestion.",
  technologies: ["Android", "QR-Code", "GPS", "IoT", "Smart Lock", "Maps API"],
  duration: "7 months",
  role: "Android Developer",
  slug: "jogjabike",
  hue: 210,
  layout: "phones",
  screens: shots("jogjabike", [["QR unlock", "phone"], ["Live location", "phone"], ["Rental", "phone"]])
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
  hue: 25,
  layout: "phones",
  screens: shots("my-nissan-car", [["Service booking", "phone"], ["Test drive", "phone"], ["Dealer locator", "phone"]])
},
{
  title: "APIaward - Anugerah Pesona Indonesia",
  dateRange: "Feb 2018 - Jun 2018",
  company: "Ministry of Tourism RI",
  description: "Indonesia's most popular tourism event application supported by the Ministry of Tourism. Platform for awarding top tourism destinations through people's choice voting, involving communities from regency to provincial level to promote tourism areas across Indonesia.",
  highlights: [
    "Built national tourism awards and voting platform",
    "Implemented secure voting system with fraud prevention",
    "Developed comprehensive tourism destination showcase",
    "Created community engagement features for tourism promotion"
  ],
  challenges: [
    "Secure voting system with duplicate prevention",
    "High traffic handling during peak voting periods",
    "Multi-region data aggregation and reporting"
  ],
  impact: "Successfully promoted tourism potential from urban to remote areas across Indonesia, increasing tourist visits and highlighting best tourism destinations nationwide.",
  technologies: ["Android", "Voting System", "Firebase", "Analytics", "Media Gallery"],
  duration: "5 months",
  role: "Android Developer",
  slug: "apiaward",
  hue: 85,
  layout: "phones",
  screens: shots("apiaward", [["Destinations", "phone"], ["Voting", "phone"], ["Media gallery", "phone"]])
},
{
  title: "SAPP - Sistem Administrasi Pertanggungjawaban",
  dateRange: "Feb 2019 - Mar 2019",
  company: "PT Dycode Cominfotech Development • Kominfo",
  description: "Administrative accountability system for Ministry of Communication and Information. Digital platform enabling Kominfo staff to submit and manage official business travel reports and expense accountability documentation.",
  highlights: [
    "Built government administrative reporting system",
    "Implemented document management and submission workflow",
    "Developed expense tracking and accountability features",
    "Created approval workflow for supervisors and admin"
  ],
  challenges: [
    "Government compliance and security requirements",
    "Document digitization and validation",
    "Multi-level approval workflow implementation"
  ],
  impact: "Digitalized government administrative processes, improving efficiency and accountability in business travel reporting for Kominfo staff.",
  technologies: ["Android", "Document Management", "PDF", "Secure Storage", "Workflow System"],
  duration: "2 months",
  role: "Android Developer",
  slug: "sapp",
  hue: 265,
  layout: "phones",
  screens: shots("sapp", [["Report submission", "phone"], ["Approval workflow", "phone"]])
},
{
  title: "Antar AQUA - AHS Ladies Management",
  dateRange: "Sep 2017 - Feb 2018",
  company: "PT Dycode Cominfotech Development • AQUA",
  description: "Order management application for AQUA Home Service (AHS) Ladies registered as Antar AQUA outlets. Platform enabling AHS Ladies to accept, reject, and manage customer orders with integrated reporting for sales, inventory, and consumer data.",
  highlights: [
    "Built complete order management system for water delivery service",
    "Implemented real-time order notification and acceptance workflow",
    "Developed comprehensive reporting (sales, inventory, consumer list)",
    "Created inventory tracking and management features"
  ],
  challenges: [
    "Real-time order distribution to available outlets",
    "Inventory synchronization across multiple outlets",
    "Offline capability for areas with poor connectivity"
  ],
  impact: "Streamlined AQUA home delivery operations, enabling efficient order management and improving service quality for AHS Ladies and customers.",
  technologies: ["Android", "Order Management", "Real-time Notifications", "Reporting", "Inventory System"],
  duration: "6 months",
  role: "Android Developer",
  slug: "antar-aqua",
  hue: 235,
  layout: "phones",
  screens: shots("antar-aqua", [["Order inbox", "phone"], ["Reports", "phone"], ["Inventory", "phone"]])
},
];

/** Shown large, in this order. Everything else renders as a compact card. */
export const featuredSlugs = ['gov-construction-monitoring', 'xora-connect', 'seo-pulse', 'astrnt-video-interview'];

/** "XORA Connect — Kotlin Multiplatform Passenger App" -> short name plus a descriptor line. */
export function splitTitle(title: string): { name: string; tag?: string } {
  const [name, ...rest] = title.split(/\s[—-]\s/);
  return rest.length ? { name, tag: glue(rest.join(' — ')) } : { name };
}

/** Glues "+" and "·" separators to the word after them so a line never ends on one. */
export const glue = (t: string) => t.replace(/ ([+·]) /g, ' $1\u00a0');
