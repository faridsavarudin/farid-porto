import type { Metadata } from "next";
import { Sora, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-sora",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://faridsavarudin.vercel.app'),
  title: {
    default: "Farid Savarudin - Full-Stack & Mobile Engineer (Flutter, Python/FastAPI) | Portfolio",
    template: "%s | Farid Savarudin"
  },
  description: "Full-stack and mobile engineer with 9 years of experience: Flutter (Dart), Python / FastAPI, Laravel, PostgreSQL, React, Next.js and Astro, Kotlin and Android. Builds with AI coding agents and n8n automation, deployed with Docker and CI/CD. Based in Bandung, open to hybrid and remote opportunities.",
  applicationName: "Farid Savarudin Portfolio",
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
    shortcut: '/favicon.ico',
  },
  keywords: [
    "Farid Savarudin",
    "Farid Savarudin Portfolio",
    "Full-Stack Developer Bandung",
    "Fullstack Mobile Developer",
    "Flutter Developer Bandung",
    "Flutter Developer Indonesia",
    "Flutter Riverpod",
    "Python FastAPI Developer",
    "FastAPI PostgreSQL",
    "Laravel Developer",
    "React Developer",
    "Next.js Developer",
    "Astro Developer",
    "Vue.js Developer",
    "Tailwind CSS",
    "AI-Assisted Development",
    "AI Coding Agents",
    "OpenCode",
    "n8n Automation",
    "LLM API Integration",
    "Docker Compose",
    "CI/CD GitHub Actions",
    "Android Developer Bandung",
    "Kotlin Developer",
    "Kotlin Multiplatform Developer",
    "Jetpack Compose",
    "Mobile Developer Bandung",
    "Remote Developer Indonesia",
    "PT Astronaut Teknologi Indonesia",
    "ASTRNT Developer"
  ],
  authors: [{ name: "Farid Savarudin", url: "https://faridsavarudin.vercel.app" }],
  creator: "Farid Savarudin",
  publisher: "Farid Savarudin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  category: "technology",
  classification: "Portfolio Website",
  openGraph: {
    title: "Farid Savarudin - Full-Stack & Mobile Engineer (Flutter, Python/FastAPI)",
    description: "Full-stack and mobile engineer, 9 years. Flutter, Python / FastAPI, Laravel, PostgreSQL, React, Next.js, Astro, Kotlin. AI-assisted development and n8n automation. Based in Bandung.",
    url: "/",
    siteName: "Farid Savarudin Portfolio",
    locale: "en_US",
    type: "profile",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Farid Savarudin - Full-Stack & Mobile Engineer",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@faridsavarudin",
    title: "Farid Savarudin - Full-Stack & Mobile Engineer (Flutter, Python/FastAPI)",
    description: "Full-stack and mobile engineer | 9 years | Flutter | Python / FastAPI | Laravel | PostgreSQL | React | Astro | Kotlin | AI-assisted development | Bandung",
    creator: "@faridsavarudin",
    images: {
      url: "/opengraph-image",
      alt: "Farid Savarudin - Full-Stack & Mobile Engineer"
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "3YnD3Ze8xo30f19p9EB2I3PcpoyWJ2nTumVVYKb4v74",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <title>Farid Savarudin - Full-Stack & Mobile Engineer (Flutter, Python/FastAPI) | Portfolio</title>
        <meta name="theme-color" content="#090d12" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="format-detection" content="telephone=no" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
      </head>
      <body
        className={`${plexSans.variable} ${sora.variable} ${plexMono.variable} font-sans bg-ink-950 text-ink-200 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
