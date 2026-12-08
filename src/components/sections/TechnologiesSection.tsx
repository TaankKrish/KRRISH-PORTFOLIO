import { Compass, Layers } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TECHNOLOGY_GROUPS } from "@/data/portfolio";

export function TechnologiesSection() {
  const coreGroups = TECHNOLOGY_GROUPS.filter((g) => !g.isExploring);
  const exploringGroups = TECHNOLOGY_GROUPS.filter((g) => g.isExploring);

  return (
    <section
      id="technologies"
      aria-labelledby="technologies-heading"
      className="scroll-mt-16 border-b border-white/[0.08] bg-[#0a0a0d] py-20 sm:scroll-mt-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <SectionHeader
          index="04"
          eyebrow="Technologies"
          title="Skills & Exploration"
          description="Core technologies used in development alongside emerging AI domains I am actively exploring."
          headingId="technologies-heading"
        />

        <Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreGroups.map((group) => (
              <div
                key={group.id}
                className="rounded-xl border border-white/[0.08] bg-[#0d0d11] p-6"
              >
                <div className="mb-5 flex items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                  <h3 className="font-display text-lg font-medium tracking-tight text-zinc-100">
                    {group.title}
                  </h3>
                  <Layers
                    className="h-4 w-4 shrink-0 text-zinc-400"
                    aria-hidden="true"
                  />
                </div>

                <ul className="space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-200"
                      />
                      <span className="text-sm text-zinc-200">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {exploringGroups.map((group) => (
            <div
              key={group.id}
              className="mt-6 rounded-xl border border-white/[0.08] bg-[#0d0d11] p-6 sm:p-8"
            >
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-zinc-300">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-medium tracking-tight text-zinc-100">
                      {group.title}
                    </h3>
                    <p className="text-xs text-zinc-400">
                      Active learning &amp; experimentation
                    </p>
                  </div>
                </div>

                <ul className="flex flex-wrap gap-3">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.02] px-4 py-2 text-sm text-zinc-200"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full border border-zinc-300 bg-transparent"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
