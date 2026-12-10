import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL('https://faridsavarudin.vercel.app'),
  title: {
    default: "Farid Savarudin - Mobile Engineer (Android, Kotlin Multiplatform, Flutter) | Portfolio",
    template: "%s | Farid Savarudin"
  },
  description: "Mobile engineer: native Android and Kotlin Multiplatform in Kotlin, Flutter in Dart, plus full-stack work in Python / FastAPI, Laravel, PostgreSQL, React, Next.js and Astro. Builds with AI coding agents and n8n automation, deployed with Docker and CI/CD. Open to hybrid and remote opportunities.",
  applicationName: "Farid Savarudin Portfolio",
  icons: {
    icon: [
      { url: '/icon', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon',
    shortcut: '/icon',
  },
  keywords: [
    "Farid Savarudin",
    "Farid Savarudin Portfolio",
    "Full-Stack Developer",
    "Fullstack Mobile Developer",
    "Flutter Developer",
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
    "Android Developer",
    "Kotlin Developer",
    "Kotlin Multiplatform Developer",
    "Jetpack Compose",
    "Mobile Developer",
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
    title: "Farid Savarudin - Mobile Engineer (Android, Kotlin Multiplatform, Flutter)",
    description: "Mobile engineer. Android, Kotlin Multiplatform, Flutter, Python / FastAPI, Laravel, PostgreSQL, React, Next.js, Astro. AI-assisted development and n8n automation. Open to hybrid and remote work.",
    url: "/",
    siteName: "Farid Savarudin Portfolio",
    locale: "en_US",
    type: "profile",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Farid Savarudin - Mobile Engineer (Android, Kotlin Multiplatform, Flutter)",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@faridsavarudin",
    title: "Farid Savarudin - Mobile Engineer (Android, Kotlin Multiplatform, Flutter)",
    description: "Mobile engineer | Android | Kotlin Multiplatform | Flutter | Python / FastAPI | Laravel | React | Next.js | AI-assisted development",
    creator: "@faridsavarudin",
    images: {
      url: "/opengraph-image",
      alt: "Farid Savarudin - Mobile Engineer (Android, Kotlin Multiplatform, Flutter)"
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
    <html lang="en" className={`${bricolage.variable} ${inter.variable}`}>
      <head>
        <title>Farid Savarudin - Mobile Engineer (Android, Kotlin Multiplatform, Flutter) | Portfolio</title>
        <meta name="theme-color" content="#070a13" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
