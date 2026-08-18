"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Reveal } from "@/components/ui/Reveal";
import { SeatBadge } from "@/components/ui/SeatBadge";
import { VENUE_PHOTO, VENUE_MAP_URL } from "@/lib/constants";

export function EventDetails() {
  const { t } = useLanguage();

  return (
    <section id="event" className="scroll-mt-20 bg-navy-950">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        {/* Section heading */}
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-eyebrow text-red">
            {t.details.eyebrow}
          </p>

          <span
            aria-hidden="true"
            className="mt-4 block h-1 w-14 rounded-full bg-red"
          />
        </Reveal>

        {/* Main content */}
<div className="mt-12 grid gap-x-10 gap-y-8 lg:grid-cols-2 lg:gap-x-16">

  {/* ROW 1 — Date + Time */}
  <Reveal>
    <div className="grid grid-cols-2 gap-8">
      {/* Date */}
      <div>
        <p className="font-display text-5xl font-extrabold text-white sm:text-[4.5rem] lg:text-[5rem]">
          {t.details.day}
        </p>

        <p className="mt-1 font-display text-2xl font-extrabold uppercase tracking-[0.3em] text-red sm:text-3xl">
          {t.details.month}
        </p>
      </div>

      {/* Time */}
      <div>
        <p className="font-display text-5xl font-extrabold text-white sm:text-6xl lg:text-7xl">
          {t.details.time}
        </p>

        <p className="mt-3 text-2xl font-bold uppercase tracking-widest text-white sm:text-3xl">
          {t.details.venue}
        </p>
      </div>
    </div>
  </Reveal>

  {/* RIGHT — MAP, rows 1 + 2 */}
  <Reveal delay={0.1} className="row-span-2">
    <div className="relative h-full min-h-[420px] overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:min-h-[520px]">
      <iframe
        title="Bon! Cafe location"
        src={VENUE_MAP_URL}
        className="absolute inset-0 h-full w-full"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  </Reveal>

  {/* LEFT — PHOTO, row 2 */}
  <Reveal>
    <div
      className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl ${
        VENUE_PHOTO
          ? "border border-white/10"
          : "border border-dashed border-white/20 bg-white/[0.03]"
      }`}
    >
      {VENUE_PHOTO ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={VENUE_PHOTO}
          alt={t.details.photoAlt}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <p className="text-sm uppercase tracking-widest text-white/30">
            Venue photo
          </p>
        </div>
      )}
    </div>
  </Reveal>

  {/* LEFT — SEATS, row 3 */}
  <div className="flex items-center">
    <SeatBadge label={t.details.seatsNote} />
  </div>

  {/* RIGHT — RESERVE, row 3 */}
  <div className="flex justify-end">
    <Link
      href="#register"
      className="group inline-flex items-center gap-2 rounded-full bg-red px-7 py-1.5 text-base font-bold text-white transition-all duration-200 hover:bg-red-dark hover:shadow-xl hover:shadow-red/30"
    >
      {t.details.cta}

      <ArrowRight
        size={18}
        aria-hidden="true"
        className="transition-transform duration-200 group-hover:translate-x-1"
      />
    </Link>
  </div>
</div>
      </div>
    </section>
  );
}
