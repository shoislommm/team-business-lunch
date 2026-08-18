"use client";

import { Sprout, BookOpen, Fingerprint, Compass, Telescope } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Reveal } from "@/components/ui/Reveal";

const ICONS = [Sprout, BookOpen, Fingerprint, Compass, Telescope];

export function Topics() {
  const { t } = useLanguage();

  return (
    <section className="bg-paper text-navy">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-eyebrow text-red">
            {t.topics.eyebrow}
          </p>
          <span aria-hidden="true" className="mt-4 block h-1 w-14 rounded-full bg-red" />
          <h2 className="mt-6 font-display text-3xl font-extrabold uppercase tracking-tight text-balance sm:text-4xl lg:text-5xl">
            {t.topics.heading}
          </h2>
          <p className="mt-5 max-w-xl text-lg text-navy/65">{t.topics.intro}</p>
        </Reveal>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {t.topics.cards.map((card, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <Reveal as="li" key={card.title} delay={i * 0.06} className="h-full">
                <div className="group flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-6 shadow-sm shadow-navy/5 transition-all duration-300 hover:-translate-y-1 hover:border-red/40 hover:shadow-xl hover:shadow-navy/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-red/10 text-red transition-colors group-hover:bg-red group-hover:text-white"
                  >
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-extrabold uppercase leading-snug tracking-tight">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy/65">{card.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
