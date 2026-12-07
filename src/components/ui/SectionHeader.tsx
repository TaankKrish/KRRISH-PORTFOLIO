interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  headingId: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  headingId,
}: SectionHeaderProps) {
  return (
    <div className="mb-10 border-b border-white/[0.08] pb-7 md:mb-16 md:grid md:grid-cols-12 md:items-end md:gap-8 md:pb-8">
      <div className="md:col-span-7">
        <p className="font-mono-label mb-3 text-xs tracking-[0.2em] text-zinc-400 uppercase">
          {index} / {eyebrow}
        </p>
        <h2
          id={headingId}
          className="font-display text-2xl font-medium tracking-tight text-zinc-100 sm:text-4xl"
        >
          {title}
        </h2>
      </div>
      {description ? (
        <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:col-span-5 md:mt-0">
          {description}
        </p>
      ) : null}
    </div>
  );
}
