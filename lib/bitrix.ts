/**
 * SERVER-ONLY Bitrix24 integration helpers.
 * Never import this module from a client component — it reads
 * BITRIX24_WEBHOOK_URL and UF configuration from process.env.
 */
import type { LeadPayload } from "@/types";

/**
 * Accepts either the base Bitrix REST webhook URL or a URL already ending
 * in `crm.lead.add.json`, and returns the full crm.lead.add endpoint.
 */
export function leadAddUrl(webhook: string): string {
  const trimmed = webhook.trim();

  if (trimmed.endsWith("crm.lead.add.json")) {
    return trimmed;
  }

  return `${trimmed.replace(/\/+$/, "")}/crm.lead.add.json`;
}

/**
 * Maps a validated LeadPayload to Bitrix crm.lead.add fields.
 * Every registration field has an explicit mapping; UF field codes, the
 * source id and the source URL come from server env vars (never hardcoded).
 * COMMENTS always carries a readable fallback of the full registration.
 */
export function buildLeadFields(
  payload: LeadPayload,
): Record<string, unknown> {
  const { firstName, lastName, phone, age, telegram, lang } = payload;

  const fields: Record<string, unknown> = {
    TITLE: `Business Lunch - ${firstName} ${lastName}`,
    NAME: firstName,
    LAST_NAME: lastName,
    PHONE: [
      {
        VALUE: phone.trim(),
        VALUE_TYPE: "WORK",
      },
    ],
  };

  // Dedicated custom fields — codes configured via env, never hardcoded.
  const UF_AGE = process.env.UF_AGE;
  const UF_TELEGRAM = process.env.UF_TELEGRAM;

  if (UF_AGE) {
    fields[UF_AGE] = age;
  }

  if (UF_TELEGRAM && telegram) {
    fields[UF_TELEGRAM] = telegram;
  }

  // Lead source metadata — configurable, not invented.
  const sourceId = process.env.BITRIX_SOURCE_ID;
  if (sourceId) {
    fields.SOURCE_ID = sourceId;
  }

  if (process.env.EVENT_SOURCE_URL) {
    fields.SOURCE_DESCRIPTION = process.env.EVENT_SOURCE_URL;
  }

  // Readable fallback so the lead stays informative even while UF fields
  // are not configured yet.
  fields.COMMENTS = [
    `First Name: ${firstName}`,
    `Last Name: ${lastName}`,
    `Phone: ${phone}`,
    `Age: ${age}`,
    `Telegram: ${telegram || "Not provided"}`,
    "Event: Books, Business & Beyond: The TOPAR Journey",
    "Date: 25 August 2026",
    "Time: 13:00",
    "Venue: Bon! Cafe",
    `Language: ${lang ?? "en"}`,
  ].join("\n");

  return fields;
}
