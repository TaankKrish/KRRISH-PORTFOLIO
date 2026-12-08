import { ArrowUpRight } from "lucide-react";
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
          description="Academic journey, industry internship, and technical community leadership."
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
                  className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border border-zinc-200 bg-zinc-200 sm:-left-[45px]"
                />

                <div className="rounded-xl border border-white/[0.08] bg-[#0c0c10] p-5 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono-label text-[11px] tracking-[0.16em] text-zinc-300 uppercase">
                      {entry.category}
                    </span>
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

                  {entry.description ? (
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:mt-4">
                      {entry.description}
                    </p>
                  ) : null}

                  {entry.roleProgression && entry.roleProgression.length > 0 ? (
                    <div className="mt-6 border-t border-white/[0.08] pt-5">
                      <ol
                        aria-label={`${entry.title} role progression`}
                        className="grid gap-3 sm:grid-cols-3"
                      >
                        {entry.roleProgression.map((step, index) => {
                          const isCurrent = step.stage === "Current role";
                          return (
                            <li
                              key={step.role}
                              className={`rounded-lg border p-3.5 ${
                                isCurrent
                                  ? "border-zinc-400/40 bg-white/[0.04]"
                                  : "border-white/[0.08] bg-[#09090d]"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono-label text-[10px] tracking-[0.14em] text-zinc-400 uppercase">
                                  0{index + 1} · {step.stage}
                                </span>
                                <span
                                  aria-hidden="true"
                                  className={`h-1.5 w-1.5 rounded-full ${
                                    isCurrent
                                      ? "bg-zinc-100"
                                      : "border border-zinc-500 bg-transparent"
                                  }`}
                                />
                              </div>
                              <p
                                className={`mt-2 text-sm font-medium ${
                                  isCurrent ? "text-zinc-50" : "text-zinc-300"
                                }`}
                              >
                                {step.role}
                              </p>
                            </li>
                          );
                        })}
                      </ol>
                    </div>
                  ) : null}

                  {entry.websiteUrl ? (
                    <div className="mt-5 pt-1">
                      <a
                        href={entry.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-300"
                      >
                        {entry.websiteLabel ?? "Visit Website"}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
