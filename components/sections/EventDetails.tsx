"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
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
          {/* ROW 1 — Date + Time, baseline-aligned */}
          <Reveal className="order-1">
            <div className="grid grid-cols-2 items-end gap-x-8">
              <p className="font-display text-[clamp(2.5rem,9vw,5rem)] font-extrabold leading-none text-white">
                {t.details.day}
              </p>
              <p className="font-display text-[clamp(2rem,7vw,4.5rem)] font-extrabold leading-none text-white">
                {t.details.time}
              </p>
            </div>

            <div className="mt-2 grid grid-cols-2 items-end gap-x-8">
              {/* Month */}
              <p className="font-display text-[clamp(1.25rem,3.5vw,1.875rem)] font-extrabold uppercase leading-none tracking-[0.3em] text-red">
                {t.details.month}
              </p>

              {/* Venue */}
              <p className="text-[clamp(1.25rem,3.5vw,1.875rem)] font-bold uppercase leading-none tracking-widest text-white">
                {t.details.venue}
              </p>
            </div>
          </Reveal>

          {/* PHOTO — mobile: right after date/time. desktop: below date/time, left column */}
          <Reveal className="order-2 lg:order-3">
            <div
              className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl ${
                VENUE_PHOTO
                  ? "border border-white/10"
                  : "border border-dashed border-white/20 bg-white/[0.03]"
              }`}
            >
              {VENUE_PHOTO ? (
                <Image
                  src={VENUE_PHOTO}
                  alt={t.details.photoAlt}
                  loading="lazy"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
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

          {/* MAP — mobile: after photo. desktop: right column, spans both rows */}
          <Reveal
            delay={0.1}
            className="order-3 flex flex-col gap-3 lg:order-2 lg:row-span-2"
          >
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

          {/* BOTTOM ROW — Seats + Get Direction + Reserve, single unified block */}
          <div className="order-4 flex flex-wrap items-center justify-center gap-4 lg:col-span-2 lg:justify-between">
            <SeatBadge label={t.details.seatsNote} />

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={VENUE_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full px-5 py-1.5 text-base font-bold text-white transition-all duration-200 hover:bg-red-dark hover:shadow-xl hover:shadow-white/30 w-52 h-9 border border-white/30 hover:bg-white/10"
              >
                <MapPin
                  size={18}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:"
                />
                {t.details?.address}
              </a>

              <Link
                href="#register"
                className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-red px-7 py-1.5 text-base font-bold text-white transition-all duration-200 hover:bg-red-dark hover:shadow-xl hover:shadow-red/30"
              >
                {t.details.cta}
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="flex-shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
