import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CONTACT_CHANNELS } from "@/data/portfolio";
import type { ContactChannel } from "@/types/portfolio";

function getChannelIcon(id: ContactChannel["id"]) {
  switch (id) {
    case "email":
      return Mail;
    case "linkedin":
      return Linkedin;
    case "github":
      return Github;
  }
}

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16 bg-[#070709] py-20 sm:scroll-mt-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <SectionHeader
          index="05"
          eyebrow="Contact"
          title="Let's connect."
          description="Open to meaningful software engineering conversations, Android builds, and collaborations around Generative and Agentic AI."
          headingId="contact-heading"
        />

        <Reveal>
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {CONTACT_CHANNELS.map((channel) => {
              const Icon = getChannelIcon(channel.id);

              if (channel.href && !channel.isPlaceholder) {
                return (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${channel.label}: ${channel.value} (opens in a new tab)`}
                    className="group flex flex-col gap-4 py-5 transition-colors hover:bg-white/[0.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-300 sm:flex-row sm:items-center sm:justify-between sm:px-4 sm:py-6"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] text-zinc-200 transition-colors group-hover:border-white/[0.25]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono-label text-[11px] tracking-[0.16em] text-zinc-400 uppercase">
                          {channel.label}
                        </p>
                        <p className="mt-1 break-words text-base font-medium text-zinc-100">
                          {channel.value}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 self-start pl-14 text-xs font-medium text-zinc-300 transition-colors group-hover:text-white sm:self-auto sm:pl-0">
                      Open profile
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </a>
                );
              }

              return (
                <div
                  key={channel.id}
                  className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-4 sm:py-6"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] text-zinc-500">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono-label text-[11px] tracking-[0.16em] text-zinc-400 uppercase">
                        {channel.label}
                      </p>
                      <p className="mt-1 break-words text-base text-zinc-400">
                        {channel.value}
                      </p>
                    </div>
                  </div>
                  <span className="self-start rounded-full border border-white/[0.1] px-2.5 py-1 text-[11px] text-zinc-400 sm:ml-auto sm:self-auto">
                    Placeholder
                  </span>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
