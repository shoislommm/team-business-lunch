"use client";

import {
  Rocket,
  Crown,
  BookHeart,
  Lightbulb,
  GraduationCap,
  Flame,
} from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Reveal } from "@/components/ui/Reveal";

const ICONS = [Rocket, Crown, BookHeart, Lightbulb, GraduationCap, Flame];

export function Audience() {
  const { t } = useLanguage();

  return (
    <section className="bg-navy">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-eyebrow text-red">
            {t.audience.eyebrow}
          </p>
          <span aria-hidden="true" className="mt-4 block h-1 w-14 rounded-full bg-red" />
          <h2 className="mt-6 font-display text-3xl font-extrabold uppercase tracking-tight text-balance text-white sm:text-4xl lg:text-5xl">
            {t.audience.heading}
          </h2>
        </Reveal>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.audience.cards.map((card, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <Reveal as="li" key={card.title} delay={i * 0.05} className="h-full">
                <div className="flex h-full items-start gap-5 rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm transition-colors duration-300 hover:border-red/40">
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red/15 text-red-light"
                  >
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-extrabold uppercase tracking-tight text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">
                      {card.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
