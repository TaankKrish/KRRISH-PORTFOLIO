import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { BeyondDevelopmentSection } from "@/components/sections/BeyondDevelopmentSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { TechnologiesSection } from "@/components/sections/TechnologiesSection";
import { buildStructuredData, getProductionSiteUrl } from "@/lib/seo";

export default function HomePage() {
  const structuredData = buildStructuredData(getProductionSiteUrl());

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ExperienceSection />
        <TechnologiesSection />
        <BeyondDevelopmentSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
