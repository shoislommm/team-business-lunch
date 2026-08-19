"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { Reveal } from "@/components/ui/Reveal";
import {
  speakerPhotoFor,
  speakerPhotoPositionFor,
  speakerPhotoZoomFor,
} from "@/lib/speakers";
import { SpeakerCard, type SpeakerCardData } from "./SpeakerCard";

export function Speakers() {
  const { t } = useLanguage();

  return (
    <section id="speakers" className="scroll-mt-20 bg-navy-950">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-eyebrow text-red">
            {t.speakers.eyebrow}
          </p>
          <span
            aria-hidden="true"
            className="mt-4 block h-1 w-14 rounded-full bg-red"
          />
          <h2 className="mt-6 max-w-2xl font-display text-3xl font-extrabold uppercase tracking-tight text-balance text-white sm:text-4xl lg:text-5xl">
            {t.speakers.heading}
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {(t.speakers.cards as SpeakerCardData[]).map((speaker) => (
            <SpeakerCard
              key={speaker.index}
              speaker={{
                ...speaker,
                photo: speakerPhotoFor(speaker.index),
                photoAlt: `${speaker.name}, ${speaker.role}`,
                photoPosition: speakerPhotoPositionFor(speaker.index),
                photoZoom: speakerPhotoZoomFor(speaker.index),
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
