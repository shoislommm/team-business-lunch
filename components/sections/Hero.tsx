"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SeatBadge } from "@/components/ui/SeatBadge";

/**
 * TEAM-brand hero: deep navy gradient, red-dot eyebrow pill, massive white
 * uppercase grotesque headline with a red "TOPAR" highlight, glass stat
 * cards with red underline ticks, red pill CTA + ghost secondary.
 * The visual column is pure-CSS floating glass cards — no stock photography.
 */
export function Hero() {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();

  const fade = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] as const },
        };

  // Red-highlight "TOPAR" inside the translated bottom line (same string in
  // all three languages); fall back to plain text if it is ever absent.
  const titleParts = t.hero.titleBottom.split("TOPAR");

  const stats = [
    { value: `${t.details.day} ${t.details.month}`, label: t.hero.dateLabel },
    { value: t.details.time, label: t.hero.timeLabel },
    { value: t.details.venue, label: t.hero.venueLabel },
  ];

  return (
    <section className="relative overflow-hidden bg-navy">
      {/* navy-on-navy gradient + very subtle abstract texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy-950 via-navy to-navy-800"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full bg-red/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 h-[380px] w-[380px] rounded-full bg-navy-600/50 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:pb-28 lg:pt-40">
        {/* Copy column — asymmetric 7/12 */}
        <div className="lg:col-span-7">
          <motion.p
            {...fade(0)}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[11px] font-bold uppercase tracking-eyebrow text-white/80"
          >
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-red" />
            {t.hero.eyebrow}
          </motion.p>

          <motion.h1
            {...fade(0.1)}
            className="mt-7 font-display text-4xl font-extrabold uppercase leading-[1.04] tracking-tight text-balance text-white sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            {t.hero.titleTop}
            <br />
            {titleParts.length === 2 ? (
              <>
                {titleParts[0]}
                <span className="text-red">TOPAR</span>
                {titleParts[1]}
              </>
            ) : (
              t.hero.titleBottom
            )}
          </motion.h1>

          <motion.p
            {...fade(0.2)}
            className="mt-7 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
          >
            {t.hero.subtitle}
          </motion.p>

          {/* Glass stat cards — date / time / venue with red underline ticks */}
          <motion.ul {...fade(0.3)} className="mt-10 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <li
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-4 backdrop-blur-sm"
              >
                <p className="font-display text-lg font-extrabold uppercase tracking-tight text-white">
                  {stat.value}
                </p>
                <span aria-hidden="true" className="mt-2.5 block h-1 w-7 rounded-full bg-red" />
                <p className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/55">
                  {stat.label}
                </p>
              </li>
            ))}
          </motion.ul>

          <motion.div {...fade(0.4)} className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="#register"
              className="group inline-flex items-center gap-2 rounded-full bg-red px-8 py-4 text-base font-bold text-white transition-all duration-200 hover:bg-red-dark hover:shadow-xl hover:shadow-red/30"
            >
              {t.hero.cta}
              <ArrowRight
                size={18}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
            <Link
              href="#about"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 text-base font-semibold text-white transition-colors duration-200 hover:bg-white/10"
            >
              {t.nav.about}
            </Link>
          </motion.div>

          <motion.div {...fade(0.5)} className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
            <SeatBadge label={t.hero.seatBadge} />
            <span className="text-xs font-semibold uppercase tracking-widest text-white/50">
              {t.hero.limitedNote}
            </span>
          </motion.div>
        </div>

        {/* Abstract glass-card visual column — 5/12, offset for asymmetry */}
        <div className="relative hidden lg:col-span-5 lg:block">
          <motion.div
            {...(reduceMotion
              ? {}
              : {
                  initial: { opacity: 0, scale: 0.96 },
                  animate: { opacity: 1, scale: 1 },
                  transition: { duration: 0.9, delay: 0.2 },
                })}
            className="relative ml-8 mt-4 h-full min-h-[460px]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 right-0 select-none font-display text-[15rem] font-black leading-none text-white/[0.04]"
            >
              TOPAR
            </span>

            {/* Floating glass card 1 (like the teamuni.uz hero cards) */}
            <div
              aria-hidden="true"
              className="absolute left-0 top-20 w-72 -rotate-6 rounded-2xl border border-white/10 bg-white/[0.07] p-6 backdrop-blur-md"
            >
              <span className="block h-1.5 w-16 rounded-full bg-red" />
              <div className="mt-6 space-y-3.5">
                <div className="h-2.5 w-full rounded-full bg-white/25" />
                <div className="h-2.5 w-4/5 rounded-full bg-white/15" />
                <div className="h-2.5 w-3/5 rounded-full bg-white/15" />
              </div>
            </div>

            {/* Floating glass card 2 */}
            <div
              aria-hidden="true"
              className="absolute bottom-14 right-0 w-64 rotate-3 rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-md"
            >
              <span className="block h-1.5 w-12 rounded-full bg-red/80" />
              <div className="mt-6 space-y-3.5">
                <div className="h-2.5 w-full rounded-full bg-white/20" />
                <div className="h-2.5 w-2/3 rounded-full bg-white/15" />
              </div>
            </div>

            <p className="absolute -right-6 top-1/2 rotate-90 text-[10px] font-bold uppercase tracking-eyebrow text-white/35">
              Books → Ideas → Business → People → Future
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
