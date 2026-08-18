"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { Reveal } from "@/components/ui/Reveal";
import { RegistrationForm } from "@/components/register/RegistrationForm";

/**
 * Embedded registration on the landing page (id="register"). Reuses the exact
 * same RegistrationForm/validation/API as the standalone /register page;
 * every "Reserve Your Seat" CTA on the landing smooth-scrolls here.
 */
export function RegistrationSection() {
  const { t } = useLanguage();

  return (
    <section id="register" className="relative scroll-mt-20 overflow-hidden bg-navy-950">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-[360px] w-[360px] rounded-full bg-red/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-[300px] w-[300px] rounded-full bg-navy-600/40 blur-[110px]"
      />
      <div className="relative mx-auto max-w-3xl px-5 py-24 sm:px-8 lg:py-32">
        <Reveal className="text-center">
          <span aria-hidden="true" className="mx-auto block h-1 w-14 rounded-full bg-red" />
          <h2 className="mt-6 font-display text-3xl font-extrabold uppercase tracking-tight text-balance text-white sm:text-4xl lg:text-5xl">
            {t.register.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
            {t.register.subtitle}
          </p>
        </Reveal>
        <Reveal delay={0.1} className="mt-12">
          <RegistrationForm theme="dark" />
        </Reveal>
      </div>
    </section>
  );
}
