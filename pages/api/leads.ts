/**
 * POST /api/leads — server-side lead creation in Bitrix24.
 *
 * Architecture: Browser → Next.js (this route) → Bitrix24.
 * The browser never sees the webhook URL, UF configuration, the raw
 * Bitrix response, or any internal error details.
 */
import type { NextApiRequest, NextApiResponse } from "next";
import { buildLeadFields, leadAddUrl } from "@/lib/bitrix";
import { validateLeadPayload } from "@/lib/validation";

type JsonBody = Record<string, unknown>;

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<JsonBody>,
) {
  // POST only — every other method gets a predictable 405.
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res
      .status(405)
      .json({ success: false, error: "Method not allowed" });
  }

  // Server-side validation — never trust client-side validation alone.
  // The Pages Router body parser yields `undefined`/throws on malformed JSON,
  // which simply fails validation below — a client error, not a 500.
  const payload = validateLeadPayload(req.body);
  if (!payload) {
    return res
      .status(400)
      .json({ success: false, error: "Invalid form data" });
  }

  const webhook = process.env.BITRIX24_WEBHOOK_URL;
  if (!webhook) {
    // Missing server configuration — never expose which variable or why.
    console.error("[leads] Missing server configuration");
    return res
      .status(500)
      .json({ success: false, error: "Server configuration error" });
  }

  const fields = buildLeadFields(payload);

  let bitrixRes: Response;
  try {
    bitrixRes = await fetch(leadAddUrl(webhook), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fields,
        params: {
          REGISTER_SONET_EVENT: "Y",
        },
      }),
    });
  } catch {
    // Network-level failure (DNS, TLS, timeout). Never log the URL/env.
    console.error("[leads] Bitrix request failed");
    return res.status(502).json({
      success: false,
      error: "Registration service unavailable",
    });
  }

  interface BitrixLeadAddResponse {
    result?: unknown;
    error?: string;
  }
  let data: BitrixLeadAddResponse | null = null;
  try {
    data = (await bitrixRes.json()) as BitrixLeadAddResponse;
  } catch {
    data = null;
  }

  // Non-OK HTTP status or a Bitrix-level error in the body → 502.
  // Safe logging only: HTTP status + Bitrix error code. Never the webhook,
  // env vars, request payload, or the raw Bitrix response body.
  if (!bitrixRes.ok || (data && typeof data.error === "string")) {
    console.error("[leads] Bitrix lead creation failed", {
      status: bitrixRes.status,
      error: data?.error,
    });
    return res.status(502).json({
      success: false,
      error: "Registration service unavailable",
    });
  }

  return res.status(200).json({ success: true, id: data?.result });
}
