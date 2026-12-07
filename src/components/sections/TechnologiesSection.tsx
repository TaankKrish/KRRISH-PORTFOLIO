import { Compass, Layers } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TECHNOLOGY_GROUPS } from "@/data/portfolio";

export function TechnologiesSection() {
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
          title="Toolkit & Exploration"
          description="Separated honestly between technologies used in day-to-day builds and emerging domains currently under active exploration."
          headingId="technologies-heading"
        />

        <Reveal>
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
            {TECHNOLOGY_GROUPS.map((group) => {
              const isExploring = group.id === "currently-exploring";
              const Icon = isExploring ? Compass : Layers;

              return (
                <div
                  key={group.id}
                  className="rounded-xl border border-white/[0.08] bg-[#0d0d11] p-6 sm:p-9"
                >
                  <div className="mb-7 flex items-start justify-between gap-4 border-b border-white/[0.08] pb-6 sm:mb-8">
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-medium tracking-tight text-zinc-100 sm:text-2xl">
                        {group.title}
                      </h3>
                      <p className="mt-2 text-sm text-zinc-400">
                        {group.subtitle}
                      </p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-zinc-300">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <ul className="divide-y divide-white/[0.06]">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                              isExploring
                                ? "border border-zinc-300 bg-transparent"
                                : "bg-zinc-200"
                            }`}
                          />
                          <span className="text-sm font-medium text-zinc-100">
                            {item.name}
                          </span>
                        </div>
                        <span className="pl-4.5 text-xs text-zinc-400 sm:pl-0 sm:text-right">
                          {item.context}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
