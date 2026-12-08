import { Reveal } from "@/components/ui/Reveal";
import { CREATIVE_INTERESTS } from "@/data/portfolio";

export function BeyondDevelopmentSection() {
  return (
    <section
      id="beyond-development"
      aria-labelledby="beyond-heading"
      className="border-b border-white/[0.08] bg-[#070709] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono-label text-[11px] tracking-[0.18em] text-zinc-400 uppercase">
                Creative Interests
              </p>
              <h2
                id="beyond-heading"
                className="font-display mt-1 text-lg font-medium tracking-tight text-zinc-200 sm:text-xl"
              >
                Beyond Development
              </h2>
            </div>

            <ul className="flex flex-wrap gap-2.5">
              {CREATIVE_INTERESTS.map((interest) => (
                <li
                  key={interest}
                  className="rounded-full border border-white/[0.08] bg-[#0c0c10] px-3.5 py-1.5 text-xs text-zinc-300"
                >
                  {interest}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
