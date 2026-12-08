import { SITE_IDENTITY } from "@/data/portfolio";

export function getProductionSiteUrl(): string | undefined {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    const normalized = vercelProd.startsWith("http")
      ? vercelProd
      : `https://${vercelProd}`;
    return normalized.replace(/\/+$/, "");
  }

  return undefined;
}

export function buildStructuredData(siteUrl?: string) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_IDENTITY.name,
    jobTitle: "Android Developer",
    description: SITE_IDENTITY.heroDescription,
    email: "mailto:chandrakrish2006@gmail.com",
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: SITE_IDENTITY.institutionFull,
    },
    knowsAbout: [
      "Kotlin",
      "Android Development",
      "Python",
      "Generative AI",
      "AI Integration",
      "Agentic AI",
    ],
    sameAs: [
      "https://github.com/TaankKrish",
      "https://www.linkedin.com/in/krrish2006/",
    ],
    ...(siteUrl ? { url: siteUrl } : {}),
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Krish Portfolio",
    description: SITE_IDENTITY.heroDescription,
    ...(siteUrl ? { url: siteUrl } : {}),
  };

  return [person, website];
}
