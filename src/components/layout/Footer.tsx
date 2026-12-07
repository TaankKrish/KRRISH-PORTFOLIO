import { ArrowUp } from "lucide-react";
import { SITE_IDENTITY } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#070709]">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-6 py-10 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-display font-semibold tracking-[0.16em] text-zinc-200">
            {SITE_IDENTITY.wordmark}
          </span>
          <span aria-hidden="true" className="text-zinc-700">
            /
          </span>
          <span>{SITE_IDENTITY.role}</span>
        </div>

        <div className="flex items-center justify-between gap-6 sm:justify-end">
          <p className="font-mono-label tracking-wide text-zinc-400">
            {SITE_IDENTITY.educationShort}
          </p>
          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] px-3 py-1.5 font-mono-label text-[11px] tracking-wider text-zinc-300 uppercase transition-colors hover:border-white/[0.25] hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-300"
          >
            Top
            <ArrowUp className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
