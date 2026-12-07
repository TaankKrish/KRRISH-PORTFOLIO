import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import {
  HERO_MOBILE_POSTER_FRAME,
  HERO_POSTER_FRAME,
  MOBILE_SEQUENCE_MEDIA_QUERY,
} from "@/lib/sequence";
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

export const metadata: Metadata = {
  title: "Krish — Android Developer & AI Enthusiast",
  description:
    "Personal portfolio of Krish, Computer Science and Technology student at MAIT exploring Android development, software engineering, Generative AI, and Agentic AI.",
  keywords: [
    "Krish",
    "Android Developer",
    "Kotlin",
    "AI Enthusiast",
    "Generative AI",
    "Agentic AI",
    "MAIT",
    "Portfolio",
  ],
  openGraph: {
    title: "Krish — Android Developer & AI Enthusiast",
    description:
      "Building ideas into intelligent experiences. Computer Science and Technology student at MAIT.",
    type: "website",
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
