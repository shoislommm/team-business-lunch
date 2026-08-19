"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

const SCROLL_THRESHOLD = 24;

export function Navbar() {
  const { t } = useLanguage();
  const { pathname } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close the menu on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // On the landing, "Reserve Your Seat" smooth-scrolls to the embedded
  // registration section; on /register itself it just links to the page.
  const onRegisterPage = pathname === "/register";
  const ctaHref = onRegisterPage ? "/register" : "/#register";

  const anchors = [
    { href: "/#about", label: t.nav.about },
    { href: "/#speakers", label: t.nav.speakers },
    { href: "/#event", label: t.nav.event },
    { href: "/#team", label: t.nav.team },
    { href: ctaHref, label: t.nav.register },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-navy/10 bg-white py-3 shadow-sm"
          : "border-b border-transparent bg-white py-5"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href="https://teamuni.uz"
          target="_blank"
          rel="noopener noreferrer"
          className="leading-none"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="https://static.tildacdn.com/tild3635-6237-4131-b536-663834363036/ChatGPT_Image_12__20.png"
            alt="TEAM University logo"
            className="h-10 w-auto"
            width={100}
            height={40}
          />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 lg:flex">
          {anchors.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="text-sm font-semibold text-navy/70 transition-colors duration-200 hover:text-red"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-5 lg:flex">
          <LanguageSwitcher />
          <Link
            href={ctaHref}
            className="rounded-full bg-red px-5 py-2.5 text-sm font-bold text-white transition-all duration-200 hover:bg-red-dark hover:shadow-lg hover:shadow-red/25"
          >
            {t.nav.cta}
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="rounded p-2 text-navy lg:hidden"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[63px] z-40 flex flex-col bg-white px-6 pb-10 pt-8 lg:hidden"
          >
            <ul className="flex flex-col gap-2">
              {anchors.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block border-b border-navy/10 py-4 font-display text-2xl font-extrabold uppercase tracking-tight text-navy transition-colors hover:text-red"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-col gap-6 pt-10">
              <LanguageSwitcher variant="menu" className="w-min" />
              <Link
                href={ctaHref}
                onClick={() => setMenuOpen(false)}
                className="rounded-full bg-red px-6 py-3.5 text-center text-base font-bold text-white transition-colors hover:bg-red-dark"
              >
                {t.nav.cta}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
