"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { Reveal } from "@/components/ui/Reveal";

/** Translated heading block for /register. */
export function RegisterIntro() {
  const { t } = useLanguage();

  return (
    <Reveal>
      <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[11px] font-bold uppercase tracking-eyebrow text-white/80">
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-red" />
        {t.hero.eyebrow}
      </p>
      <h1 className="mt-6 font-display text-4xl font-extrabold uppercase tracking-tight text-balance text-white sm:text-5xl">
        {t.register.title}
      </h1>
      <p className="mt-4 text-base leading-relaxed text-white/65 sm:text-lg">
        {t.register.subtitle}
      </p>
      <p className="mt-3 text-sm font-bold uppercase tracking-widest text-red-light">
        {t.details.day} {t.details.month} · {t.details.time} · {t.details.venue}
      </p>
    </Reveal>
  );
}
