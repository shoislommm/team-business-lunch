"use client";

import Link from "next/link";
import { Armchair } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

/**
 * Full-capacity state for /register. Rendered instead of the form when
 * REGISTRATION_CLOSED (lib/constants.ts) is set to true. Hidden by default.
 */
export function FullCapacity() {
  const { t } = useLanguage();

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.06] px-6 py-12 text-center backdrop-blur-sm sm:px-12">
      <Armchair
        size={40}
        aria-hidden="true"
        className="mx-auto text-red"
        strokeWidth={1.5}
      />
      <h2 className="mt-6 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
        {t.register.full.title}
      </h2>
      <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-white/65">
        {t.register.full.text}
      </p>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/45">
        {t.register.full.note}
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-full border border-red/60 px-7 py-3 text-sm font-bold text-red-light transition-colors duration-200 hover:bg-red/10 hover:text-white"
      >
        {t.register.full.back}
      </Link>
    </div>
  );
}
