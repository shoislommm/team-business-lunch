"use client";

import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Reveal } from "@/components/ui/Reveal";
import { SeatBadge } from "@/components/ui/SeatBadge";
import { VENUE_PHOTO } from "@/lib/constants";

export function EventDetails() {
  const { t } = useLanguage();

  return (
    <section id="event" className="scroll-mt-20 bg-navy-950">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-eyebrow text-red">
            {t.details.eyebrow}
          </p>
          <span
            aria-hidden="true"
            className="mt-4 block h-1 w-14 rounded-full bg-red"
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-display text-[7rem] font-black leading-[0.85] text-white sm:text-[11rem] lg:text-[13rem]">
                {t.details.day}
              </p>
              <p className="mt-2 font-display text-3xl font-extrabold uppercase tracking-[0.2em] text-red sm:text-5xl">
                {t.details.month}
              </p>
            </div>
            <div className="space-y-6 lg:col-span-4">
              <p className="font-display text-5xl font-extrabold text-white sm:text-6xl">
                {t.details.time}
              </p>
              <p className="text-2xl font-bold uppercase tracking-widest text-white sm:text-3xl">
                {t.details.venue}
              </p>

              {/* Venue photo slot — same reserved space with or without a photo */}
              <div
                className={`relative aspect-[4/3] overflow-hidden rounded-2xl ${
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
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6">
                    <MapPin
                      size={28}
                      aria-hidden="true"
                      className="text-white/40"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-14 flex flex-wrap items-center gap-6 border-t border-white/10 pt-10">
            <SeatBadge label={t.details.seatsNote} />
            <Link
              href="#register"
              className="group inline-flex items-center gap-2 rounded-full bg-red px-7 py-3.5 text-base font-bold text-white transition-all duration-200 hover:bg-red-dark hover:shadow-xl hover:shadow-red/30"
            >
              {t.details.cta}
              <ArrowRight
                size={18}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
