"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { Reveal } from "@/components/ui/Reveal";
import { EVENT_CAPACITY } from "@/lib/constants";

interface SeatCounterProps {
  /**
   * Reserved-seat count from real server data. Leave undefined for the static
   * honest display ("20 seats available"); wire a real number in later to get
   * the dynamic "{remaining} / {capacity} seats remaining" treatment.
   */
  reserved?: number;
}

export function SeatCounter({ reserved }: SeatCounterProps) {
  const { t } = useLanguage();

  const hasLiveCount = typeof reserved === "number";
  const remaining = hasLiveCount
    ? Math.max(0, EVENT_CAPACITY - (reserved as number))
    : EVENT_CAPACITY;

  return (
    <section
      className="relative overflow-hidden border-t border-white/10 bg-paper text-navy"
      aria-live="polite"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-red/10 blur-[120px]"
      />
      <div className="relative mx-auto max-w-5xl px-5 py-24 text-center sm:px-8 lg:py-32">
        <Reveal>
          <p className="font-display font-black uppercase leading-none tracking-tight text-balance text-white text-[clamp(2rem,8vw,5rem)]">
            {hasLiveCount ? (
              <>
                <span className="text-navy">{remaining}</span>
                <span className="text-navy"> / {EVENT_CAPACITY}</span>
              </>
            ) : (
              <>
                <span className="whitespace-nowrap text-navy">
                  {t.seats.big.line1}
                </span>
                <br />
                <span className="whitespace-nowrap text-navy">
                  {t.seats.big.line2}
                </span>
              </>
            )}
          </p>
          <span
            aria-hidden="true"
            className="mx-auto mt-6 block h-1.5 w-16 rounded-full bg-red"
          />
          <p className="mt-6 text-[clamp(1.125rem,3vw,1.5rem)] font-semibold text-navy/70">
            {t.seats.tagline}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
