import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ABOUT_PARAGRAPHS, SITE_IDENTITY } from "@/data/portfolio";

const PROFILE_FACTS = [
  { label: "Name", value: SITE_IDENTITY.name },
  { label: "Degree", value: SITE_IDENTITY.degreeFull },
  { label: "Institution", value: SITE_IDENTITY.institutionFull },
  { label: "Duration", value: SITE_IDENTITY.educationDuration },
  { label: "Focus", value: "Android (Kotlin) & AI Integration" },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 border-b border-white/[0.08] bg-[#070709] py-20 sm:scroll-mt-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <SectionHeader
          index="01"
          eyebrow="About"
          title="Software craft, grounded in curiosity."
          description="Undergraduate engineer building a foundation in Android software while exploring Generative AI and Agentic AI."
          headingId="about-heading"
        />

        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <dl className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {PROFILE_FACTS.map((fact) => (
                  <div key={fact.label} className="py-4">
                    <dt className="font-mono-label text-[11px] tracking-[0.16em] text-zinc-400 uppercase">
                      {fact.label}
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-zinc-200">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="space-y-6 lg:col-span-8 lg:pl-4">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === 0
                      ? "text-lg leading-relaxed font-normal text-zinc-100 sm:text-2xl sm:leading-relaxed"
                      : "max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg sm:leading-relaxed"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
