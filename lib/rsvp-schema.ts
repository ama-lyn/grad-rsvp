import { config } from "@/lib/config";

/** One reply, as it is saved. Shared by the form (quick feedback) and the API (the real check). */
export type Rsvp = {
  name: string;
  attending: boolean;
  guests: number; // people coming, the guest included. 0 when not attending.
  note: string;
};

export const LIMITS = { name: 80, note: 300 } as const;

export type ParseResult =
  | { ok: true; value: Rsvp; bot: boolean }
  | { ok: false; error: string };

/** Tidy a text field: no control characters, collapsed spaces, trimmed and length-limited. */
function clean(v: unknown, max: number): string {
  if (typeof v !== "string") return "";
  return v
    .replace(/[\u0000-\u001f\u007f]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export function parseRsvp(input: unknown): ParseResult {
  if (typeof input !== "object" || input === null) return { ok: false, error: "Something went wrong. Please try again." };
  const d = input as Record<string, unknown>;

  // Real guests never see the hidden "website" field. Bots fill it in.
  const bot = typeof d.website === "string" && d.website.trim() !== "";

  const name = clean(d.name, LIMITS.name);
  if (name.length < 2) return { ok: false, error: "Please enter your name." };

  if (d.attending !== "yes" && d.attending !== "no") {
    return { ok: false, error: "Please choose whether you can make it." };
  }
  const attending = d.attending === "yes";

  let guests = 0;
  if (attending) {
    guests = typeof d.guests === "number" ? d.guests : Number(d.guests);
    if (!Number.isInteger(guests) || guests < 1 || guests > config.rsvp.maxGuests) {
      return { ok: false, error: `Please choose between 1 and ${config.rsvp.maxGuests} people.` };
    }
  }

  return { ok: true, bot, value: { name, attending, guests, note: clean(d.note, LIMITS.note) } };
}
