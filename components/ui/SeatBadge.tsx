import { EVENT_CAPACITY } from "@/lib/constants";

interface SeatBadgeProps {
  label: string;
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Limited-capacity indicator ("ONLY 20 SEATS"). The number always comes from
 * EVENT_CAPACITY — never hardcode a fabricated remaining-seat count.
 */
export function SeatBadge({ label, variant = "dark", className = "" }: SeatBadgeProps) {
  const palette =
    variant === "dark"
      ? "border-red/50 bg-red/15 text-white"
      : "border-red/40 bg-red/10 text-red-dark";

  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-[clamp(0.65rem,1.6vw,0.75rem)] font-bold uppercase tracking-eyebrow ${palette} ${className}`}
    >
      <span className="relative flex h-2 w-2 flex-shrink-0" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60 motion-reduce:animate-none" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-red" />
      </span>
      {label.replace("20", String(EVENT_CAPACITY))}
    </span>
  );
}