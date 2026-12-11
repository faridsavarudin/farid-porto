import type { Metadata } from "next";
import "./globals.css";

const title = "Farid Savarudin | Software Engineer: Android, Flutter, KMP & Full-Stack";
const description = "Software engineer in Bandung / Cimahi, Indonesia. 9 years building Android, Flutter and Kotlin Multiplatform apps plus full-stack web with Python, FastAPI and Next.js. Available for remote work.";

export const metadata: Metadata = {
  metadataBase: new URL('https://faridsavarudin.vercel.app'),
  title: {
    default: title,
    template: "%s | Farid Savarudin"
  },
  description,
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
    "Software Engineer Indonesia",
    "Senior Mobile Developer",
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
    title,
    description,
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
    title,
    description,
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
    <html lang="en">
      <head>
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
