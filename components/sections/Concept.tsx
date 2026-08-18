"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { Reveal } from "@/components/ui/Reveal";

export function Concept() {
  const { t } = useLanguage();

  return (
    <section id="about" className="scroll-mt-20 bg-paper text-navy">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-xs font-bold uppercase tracking-eyebrow text-red">
              {t.concept.eyebrow}
            </p>
            <span aria-hidden="true" className="mt-4 block h-1 w-14 rounded-full bg-red" />
          </Reveal>
          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="font-display text-3xl font-extrabold uppercase leading-tight tracking-tight text-balance sm:text-4xl lg:text-5xl">
                {t.concept.heading}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-navy/70">
                {t.concept.body}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
