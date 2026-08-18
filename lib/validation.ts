/**
 * Shared validators for the registration lead payload.
 * Used server-side in pages/api/leads.ts; the client form reuses the
 * same predicates so browser and server validation never drift apart.
 * Never trust the client — the API re-validates everything.
 */
import { isLang, type Lang } from "@/lib/i18n/types";
import type { LeadPayload } from "@/types";

export const NAME_MAX_LENGTH = 80;
export const AGE_MIN = 10;
export const AGE_MAX = 99;

export const PHONE_RE = /^\+?\d[\d\s-]{8,}$/;
export const TELEGRAM_RE = /^@?[a-zA-Z0-9_]{5,32}$/;

/** Names: string, trim, non-empty, ≤ NAME_MAX_LENGTH chars. */
export function isValidName(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.trim().length > 0 &&
    value.trim().length <= NAME_MAX_LENGTH
  );
}

export function isValidPhone(value: unknown): value is string {
  return typeof value === "string" && PHONE_RE.test(value.trim());
}

/**
 * Age: numeric integer within AGE_MIN–AGE_MAX.
 * Rejects malformed values (NaN, non-integers, non-finite, out of range)
 * instead of silently coercing them.
 */
export function isValidAge(value: unknown): value is number {
  if (typeof value === "number") {
    return Number.isInteger(value) && value >= AGE_MIN && value <= AGE_MAX;
  }
  if (typeof value === "string" && value.trim() !== "") {
    const trimmed = value.trim();
    if (!/^\d+$/.test(trimmed)) return false;
    const parsed = Number(trimmed);
    return Number.isInteger(parsed) && parsed >= AGE_MIN && parsed <= AGE_MAX;
  }
  return false;
}

/**
 * Telegram username: optional. When provided must be a string that, after
 * trimming, matches a valid username with or without the leading "@".
 */
export function isValidTelegram(value: unknown): value is string {
  return typeof value === "string" && TELEGRAM_RE.test(value.trim());
}

/** Normalized, validated lead payload — or null when any field is invalid. */
export function validateLeadPayload(body: unknown): LeadPayload | null {
  if (typeof body !== "object" || body === null) return null;
  const raw = body as Record<string, unknown>;

  if (!isValidName(raw.firstName)) return null;
  if (!isValidName(raw.lastName)) return null;
  if (!isValidPhone(raw.phone)) return null;
  if (!isValidAge(raw.age)) return null;

  // Telegram is optional: absent, null, or an empty/whitespace string all
  // mean "not provided"; anything else must pass the username format check.
  const rawTelegram = raw.telegram;
  let telegram: string | undefined;
  if (rawTelegram !== undefined && rawTelegram !== null) {
    if (typeof rawTelegram !== "string") return null;
    const trimmed = rawTelegram.trim();
    if (trimmed.length > 0) {
      if (!isValidTelegram(trimmed)) return null;
      telegram = trimmed;
    }
  }

  // lang is optional but, when present, must be a supported language.
  let lang: Lang | undefined;
  if (raw.lang !== undefined && raw.lang !== null && raw.lang !== "") {
    if (!isLang(raw.lang)) return null;
    lang = raw.lang;
  }

  return {
    firstName: raw.firstName.trim(),
    lastName: raw.lastName.trim(),
    phone: raw.phone.trim(),
    age:
      typeof raw.age === "number" ? raw.age : Number(String(raw.age).trim()),
    ...(telegram ? { telegram } : {}),
    ...(lang ? { lang } : {}),
  };
}
