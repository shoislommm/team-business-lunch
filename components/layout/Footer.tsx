"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { TEAM_UNIVERSITY_URL, TOPAR_URL } from "@/lib/constants";

export function Footer() {
  const { t } = useLanguage();

  const navLinks = [
    { href: "/#about", label: t.nav.about },
    { href: "/#speakers", label: t.nav.speakers },
    { href: "/#event", label: t.nav.event },
    { href: "/#register", label: t.nav.register },
  ];

  const externalLinks = [
    { href: TEAM_UNIVERSITY_URL, label: t.footer.teamWebsite },
    { href: TOPAR_URL, label: t.footer.topar },
  ];

  return (
    <footer className="border-t border-white/10 bg-navy-950">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link href="https://teamuni.uz" target="_blank" rel="noopener noreferrer" className="leading-none">
              <Image
                src="https://static.tildacdn.com/tild6564-3335-4636-b730-323965336565/Team_Uni_LOGO.png"
                alt="TEAM University logo"
                className="h-10 w-auto"
                width={100}
                height={40}
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              {t.footer.tagline}
            </p>
            <div className="mt-5">
              <LanguageSwitcher variant="footer" />
            </div>
          </div>

          <nav aria-label={t.footer.navHeading}>
            <h3 className="text-xs font-bold uppercase tracking-eyebrow text-red">
              {t.footer.navHeading}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-eyebrow text-red">
              {t.footer.linksHeading}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {externalLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6">
          <p className="text-xs text-white/45">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
