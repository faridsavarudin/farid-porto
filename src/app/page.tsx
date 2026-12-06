import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  // Enhanced Structured data for better SEO ranking
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Farid Savarudin",
    alternateName: "Farid Savarudin Full-Stack Developer",
    jobTitle: "Full-Stack & Mobile Engineer",
    description: "Full-stack and mobile engineer with 9 years of professional experience in Flutter, Python / FastAPI, Laravel, PostgreSQL, React, Next.js, Kotlin and Android, building with AI coding agents. Based in Bandung, Indonesia.",
    url: "https://faridsavarudin.vercel.app",
    image: "https://faridsavarudin.vercel.app/opengraph-image",
    sameAs: [
      "https://github.com/faridsavarudin",
      "https://www.linkedin.com/in/farid-savarudin",
    ],
    knowsAbout: [
      "Flutter",
      "Dart",
      "Riverpod",
      "BLoC",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Laravel PHP Framework",
      "REST API Development",
      "OpenAPI",
      "React.js",
      "Next.js",
      "Astro",
      "Vue.js",
      "Tailwind CSS",
      "TypeScript",
      "Docker",
      "CI/CD",
      "GitHub Actions",
      "AI-Assisted Development",
      "AI Coding Agents",
      "n8n Workflow Automation",
      "LLM API Integration",
      "Android Development",
      "Kotlin",
      "Kotlin Multiplatform",
      "Jetpack Compose",
      "Clean Architecture",
      "Offline-first Mobile Apps",
    ],
    hasOccupation: {
      "@type": "Occupation",
      name: "Full-Stack & Mobile Engineer",
      occupationLocation: {
        "@type": "City",
        name: "Bandung"
      },
      estimatedSalary: {
        "@type": "MonetaryAmountDistribution",
        name: "base",
        currency: "IDR"
      },
      description: "Builds Flutter and native Android apps, Python / FastAPI and Laravel backends, and React, Next.js and Astro web interfaces",
      skills: "Flutter, Dart, Riverpod, Python, FastAPI, PostgreSQL, Laravel, React, Next.js, Astro, Tailwind CSS, Docker, Kotlin, Android SDK, n8n"
    },
    knowsLanguage: ["English", "Indonesian"],
  };

  // BreadcrumbList Schema for better navigation understanding
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://faridsavarudin.vercel.app"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "About",
        "item": "https://faridsavarudin.vercel.app/#about"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Skills",
        "item": "https://faridsavarudin.vercel.app/#skills"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Projects",
        "item": "https://faridsavarudin.vercel.app/#projects"
      },
      {
        "@type": "ListItem",
        "position": 5,
        "name": "Contact",
        "item": "https://faridsavarudin.vercel.app/#contact"
      }
    ]
  };

  // Website Schema
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Farid Savarudin - Full-Stack & Mobile Engineer Portfolio",
    "alternateName": ["Farid Savarudin", "Farid Savarudin Portfolio"],
    "url": "https://faridsavarudin.vercel.app",
    "description": "Portfolio of a full-stack and mobile engineer: Flutter, Python / FastAPI, Laravel, React, Next.js, Astro and AI-assisted development",
    "inLanguage": "en",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://faridsavarudin.vercel.app/?s={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <>
      {/* Enhanced Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      
      <main className="relative min-h-screen bg-ink-950 text-ink-200 selection:bg-signal-amber/30">
        <div
          className="pointer-events-none fixed inset-0 signal-grid opacity-60"
          aria-hidden="true"
        />
        <div className="relative">
          <Navbar />
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
          <Footer />
        </div>
      </main>
    </>
  );
}
