import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EXPERIENCE_TIMELINE } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-16 border-b border-white/[0.08] bg-[#070709] py-20 sm:scroll-mt-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <SectionHeader
          index="03"
          eyebrow="Experience"
          title="Background & Timeline"
          description="Academic foundation alongside clearly labelled slots for upcoming verified internships, freelance work, and community involvement."
          headingId="experience-heading"
        />

        <Reveal>
          <ol className="relative space-y-0 border-l border-white/[0.08] pl-5 sm:pl-10">
            {EXPERIENCE_TIMELINE.map((entry) => (
              <li
                key={entry.id}
                className="relative pb-8 last:pb-0 sm:pb-12"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border sm:-left-[45px] ${
                    entry.isPlaceholder
                      ? "border-zinc-500 bg-[#070709]"
                      : "border-zinc-200 bg-zinc-200"
                  }`}
                />

                <div className="rounded-xl border border-white/[0.08] bg-[#0c0c10] p-5 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono-label text-[11px] tracking-[0.16em] text-zinc-300 uppercase">
                        {entry.category}
                      </span>
                      {entry.isPlaceholder ? (
                        <span className="rounded-full border border-white/[0.1] px-2.5 py-0.5 text-[11px] text-zinc-400">
                          Placeholder
                        </span>
                      ) : (
                        <span className="rounded-full border border-zinc-700 bg-zinc-900 px-2.5 py-0.5 text-[11px] text-zinc-200">
                          Verified
                        </span>
                      )}
                    </div>
                    <span className="font-mono-label text-xs text-zinc-400">
                      {entry.period}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-lg font-medium tracking-tight text-zinc-100 sm:text-xl">
                    {entry.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-zinc-300">
                    {entry.organization}
                  </p>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:mt-4">
                    {entry.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
