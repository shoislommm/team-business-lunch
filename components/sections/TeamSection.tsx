"use client";

import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Reveal } from "@/components/ui/Reveal";
import { TEAM_UNIVERSITY_URL } from "@/lib/constants";

export function TeamSection() {
  const { t } = useLanguage();

  return (
    <section id="team" className="scroll-mt-20 border-y border-navy/10 bg-white text-navy">
      <div className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8 lg:py-24">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-eyebrow text-red">
            {t.team.eyebrow}
          </p>
          <span aria-hidden="true" className="mx-auto mt-4 block h-1 w-14 rounded-full bg-red" />
          <h2 className="mt-6 font-display text-3xl font-extrabold uppercase tracking-tight text-balance sm:text-4xl">
            {t.team.heading}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-navy/65 sm:text-lg">
            {t.team.body}
          </p>
          <a
            href={TEAM_UNIVERSITY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-1.5 text-sm font-bold text-red transition-colors hover:text-red-dark"
          >
            {t.team.linkLabel}
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
