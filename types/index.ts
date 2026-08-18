import type { Lang } from "@/lib/i18n/types";

/** Stable field keys submitted by the registration form to POST /api/leads. */
export interface LeadPayload {
  firstName: string;
  lastName: string;
  phone: string;
  age: number;
  telegram?: string;
  lang?: Lang;
}

export interface LeadResponse {
  success: boolean;
  id?: number;
  error?: string;
}

export type { Lang } from "@/lib/i18n/types";
export type { Dictionary } from "@/lib/i18n/dictionaries";
