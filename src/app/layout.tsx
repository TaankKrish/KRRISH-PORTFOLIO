import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import {
  HERO_MOBILE_POSTER_FRAME,
  HERO_POSTER_FRAME,
  MOBILE_SEQUENCE_MEDIA_QUERY,
} from "@/lib/sequence";
import { getProductionSiteUrl } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = getProductionSiteUrl();

const SEO_TITLE =
  "Krish — Android Developer | Agentic AI & AI-Powered Systems";
const SEO_DESCRIPTION =
  "Portfolio of Krish, a Computer Science and Technology undergraduate at MAIT building Android applications with Kotlin and exploring Generative AI, AI Integration, and Agentic AI.";

export const metadata: Metadata = {
  ...(siteUrl
    ? {
        metadataBase: new URL(siteUrl),
        alternates: { canonical: "/" },
      }
    : {}),
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  keywords: [
    "Krish",
    "Android Developer",
    "Kotlin",
    "Android Development",
    "Generative AI",
    "AI Integration",
    "Agentic AI",
    "Python",
    "MAIT",
  ],
  openGraph: {
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    type: "website",
    siteName: "Krish Portfolio",
    ...(siteUrl ? { url: siteUrl } : {}),
    images: [
      {
        url: HERO_POSTER_FRAME,
        width: 800,
        height: 450,
        alt: "Portrait of Krish, Android Developer and AI Enthusiast",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [HERO_POSTER_FRAME],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href={HERO_POSTER_FRAME}
          media="(min-width: 768px) and (orientation: landscape), (min-width: 1024px)"
        />
        <link
          rel="preload"
          as="image"
          href={HERO_MOBILE_POSTER_FRAME}
          media={MOBILE_SEQUENCE_MEDIA_QUERY}
        />
      </head>
      <body className="min-h-screen bg-[#070709] text-zinc-100 antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-zinc-100 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-zinc-950 focus:outline-none"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
