import type { Rsvp } from "@/lib/rsvp-schema";

/**
 * Saves one reply. This is the only file that knows where replies go (a Google Sheet,
 * through an Apps Script web app). To use another store later, change only this function.
 * Server only: it reads secrets from the environment.
 */
export async function saveRsvp(rsvp: Rsvp): Promise<void> {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  const secret = process.env.GOOGLE_SHEETS_SECRET;

  if (!url || !secret) {
    // Locally, let the form be tried without a sheet. In production a missing setup must fail loudly.
    if (process.env.NODE_ENV !== "production") {
      console.warn("[rsvp] Google Sheets is not set up, so this reply was NOT saved:", rsvp);
      return;
    }
    throw new Error("GOOGLE_SHEETS_WEBHOOK_URL and GOOGLE_SHEETS_SECRET must be set");
  }

  const res = await fetch(url, {
    method: "POST",
    // text/plain keeps this a "simple" request, which Apps Script accepts without CORS trouble
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ secret, ...rsvp }),
    redirect: "follow", // Apps Script answers through a redirect
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });

  const text = await res.text();
  let data: { ok?: boolean; error?: string } = {};
  try {
    data = JSON.parse(text);
  } catch {
    // Google sent an HTML page, usually a login page: the deployment is not set to "Anyone"
  }
  if (!res.ok || data.ok !== true) {
    throw new Error(`Sheet rejected the reply (${res.status}): ${data.error ?? text.slice(0, 120)}`);
  }
}
