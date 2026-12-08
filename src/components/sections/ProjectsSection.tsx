import { ArrowUpRight, Briefcase, Clock } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CLIENT_PROJECTS, PERSONAL_PROJECTS } from "@/data/portfolio";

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
          description="Personal Android applications, AI integration builds, and ongoing explorations."
          headingId="projects-heading"
        />

        <Reveal>
          <div className="grid gap-6 md:grid-cols-2">
            {PERSONAL_PROJECTS.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0d0d11] p-6 transition-colors duration-300 hover:border-white/[0.16] sm:p-8"
              >
                <div>
                  <div className="mb-6 flex items-center justify-between gap-3">
                    <span className="font-mono-label text-xs tracking-[0.18em] text-zinc-400">
                      {project.index}
                    </span>
                    {project.status ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-zinc-300">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {project.status}
                      </span>
                    ) : null}
                  </div>

                  <p className="font-mono-label mb-2 text-[11px] tracking-[0.14em] text-zinc-400 uppercase">
                    {project.category}
                  </p>
                  <h3 className="font-display text-xl font-medium tracking-tight text-zinc-100 sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {project.description}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                    {project.developmentApproach}
                  </p>

                  {project.technologies && project.technologies.length > 0 ? (
                    <ul
                      aria-label={`${project.title} technologies`}
                      className="mt-5 flex flex-wrap gap-2"
                    >
                      {project.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 font-mono-label text-[11px] text-zinc-300"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>

                {project.sourceUrl ? (
                  <div className="mt-7 border-t border-white/[0.08] pt-5">
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-300"
                    >
                      View Source Code
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                ) : null}
              </article>
            ))}
          </div>

          {/* Separate Client Work Section */}
          <div className="mt-14 border-t border-white/[0.08] pt-12">
            <div className="mb-6 flex items-center justify-between gap-4">
              <p className="font-mono-label text-xs tracking-[0.18em] text-zinc-400 uppercase">
                Client Work
              </p>
              <span className="text-xs text-zinc-400">
                Separate from personal repositories
              </span>
            </div>

            <div className="grid gap-6">
              {CLIENT_PROJECTS.map((clientProject) => (
                <article
                  key={clientProject.id}
                  className="flex flex-col justify-between gap-5 rounded-xl border border-white/[0.08] bg-[#0c0c10] p-6 sm:flex-row sm:items-center sm:p-8"
                >
                  <div className="max-w-2xl">
                    <div className="mb-2 flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 font-mono-label text-[11px] tracking-[0.16em] text-zinc-400 uppercase">
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        {clientProject.category}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-medium tracking-tight text-zinc-100">
                      {clientProject.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {clientProject.description}
                    </p>
                  </div>

                  <span className="self-start rounded-full border border-white/[0.1] px-3 py-1 text-xs text-zinc-400 sm:self-center">
                    {clientProject.statusLabel}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
