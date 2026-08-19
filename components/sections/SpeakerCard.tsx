"use client";

import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export interface SpeakerCardData {
  index: string;
  name: string;
  role: string;
  positioning: string;
  description: string;
  linkLabel: string;
  linkHref: string;
  /** When set, the card renders the intentional TBA placeholder treatment. */
  photoPlaceholder?: string;
  /** Public path to the speaker photo ("" = not yet provided → placeholder). */
  photo?: string;
  /** Translated alt text for the photo (name + role). */
  photoAlt?: string;
  photoPosition?: string;
  photoZoom?: number;
}

function initialsOf(name: string): string {
  return name
    .replace(/[[\]]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}

export function SpeakerCard({ speaker }: { speaker: SpeakerCardData }) {
  const isPlaceholder = Boolean(speaker.photoPlaceholder);
  const hasPhoto = Boolean(speaker.photo);

  return (
    <Reveal className="h-full">
      <article
        className={`flex h-full flex-col rounded-2xl border p-8 backdrop-blur-sm sm:p-10 ${
          isPlaceholder
            ? "border-dashed border-white/25 bg-white/[0.03]"
            : "border-white/10 bg-white/[0.06]"
        }`}
      >
        {/* Photo slot — same reserved space on every card, with or without a photo */}
        <div
          className={`relative aspect-[4/3] overflow-hidden rounded-2xl ${
            hasPhoto
              ? "border border-white/10"
              : "border border-dashed border-white/20 bg-white/[0.03]"
          }`}
        >
          {hasPhoto ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={speaker.photo}
              alt={speaker.photoAlt ?? speaker.name}
              loading="lazy"
              className="h-full w-full object-cover"
              style={{
                objectPosition: speaker.photoPosition ?? "center",
                transform: `scale(${speaker.photoZoom ?? 1})`,
                transformOrigin: speaker.photoPosition ?? "center",
              }}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-4">
              {/* Typographic monogram avatar — never an invented photo */}
              <div
                aria-hidden="true"
                className={`flex h-20 w-20 items-center justify-center rounded-2xl font-display text-2xl font-extrabold ${
                  isPlaceholder
                    ? "border border-dashed border-white/30 bg-white/5 text-white/50"
                    : "bg-red text-white shadow-lg shadow-red/25"
                }`}
              >
                {isPlaceholder ? "?" : initialsOf(speaker.name)}
              </div>
            </div>
          )}
        </div>

        <h3 className="mt-6 font-display text-2xl font-extrabold uppercase tracking-tight text-white sm:text-3xl">
          {speaker.name}
        </h3>
        <p className="mt-2 text-sm font-bold uppercase tracking-widest text-red-light">
          {speaker.role}
        </p>

        {/* {speaker.positioning && (
          <p className="mt-5 text-lg font-semibold text-white/85">
            {speaker.positioning}
          </p>
        )}
        <p className="mt-3 text-sm leading-relaxed text-white/65">
          {speaker.description}
        </p> */}

        {speaker.linkHref && (
          <a
            href={speaker.linkHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-bold text-red-light transition-colors hover:text-white"
          >
            {speaker.linkLabel}
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        )}
      </article>
    </Reveal>
  );
}
