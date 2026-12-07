import { FolderClock } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PROJECT_PLACEHOLDERS } from "@/data/portfolio";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-16 border-b border-white/[0.08] bg-[#0a0a0d] py-20 sm:scroll-mt-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <SectionHeader
          index="02"
          eyebrow="Projects"
          title="Selected Work"
          description="Verified project entries, technical architectures, and outcomes will be populated in an upcoming milestone."
          headingId="projects-heading"
        />

        <Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECT_PLACEHOLDERS.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0d0d11] p-6 transition-colors duration-300 hover:border-white/[0.16] sm:p-7"
              >
                <div>
                  <div className="mb-7 flex items-center justify-between gap-3 sm:mb-8">
                    <span className="font-mono-label text-xs tracking-[0.18em] text-zinc-400">
                      {project.index}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.02] px-2.5 py-1 text-[11px] font-medium text-zinc-300">
                      <FolderClock className="h-3 w-3" aria-hidden="true" />
                      Placeholder
                    </span>
                  </div>

                  <p className="font-mono-label mb-2 text-[11px] tracking-[0.14em] text-zinc-400 uppercase">
                    {project.category}
                  </p>
                  <h3 className="font-display text-xl font-medium tracking-tight text-zinc-100">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-8 border-t border-white/[0.08] pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
                    <span>{project.stackLabel}</span>
                    <span className="font-mono-label">{project.yearLabel}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
