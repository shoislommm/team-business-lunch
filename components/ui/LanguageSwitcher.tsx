"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { LANGS, type Lang } from "@/lib/i18n/types";

interface LanguageSwitcherProps {
  variant?: "navbar" | "footer" | "menu";
  className?: string;
}

const LABELS: Record<Lang, string> = { en: "EN", ru: "RU", uz: "UZ" };

/**
 * teamuni.uz-style pill switcher: a bordered pill container with the ACTIVE
 * language rendered as a solid red pill with white text.
 */
export function LanguageSwitcher({ variant = "navbar", className = "" }: LanguageSwitcherProps) {
  const { lang, setLang } = useLanguage();
  const onDark = variant === "footer";

  const container = onDark
    ? "border-white/20 bg-white/5"
    : "border-navy/15 bg-navy/[0.04]";
  const inactive = onDark
    ? "text-white/60 hover:text-white"
    : "text-navy/55 hover:text-navy";

  return (
    <div
      role="group"
      aria-label="Language"
      className={`inline-flex items-center gap-0.5 rounded-full border p-1 text-xs font-bold tracking-wider ${container} ${className}`}
    >
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          aria-label={LABELS[code]}
          className={`rounded-full px-3 py-1.5 transition-colors duration-200 ${
            lang === code ? "bg-red text-white shadow-sm" : inactive
          }`}
        >
          {LABELS[code]}
        </button>
      ))}
    </div>
  );
}
