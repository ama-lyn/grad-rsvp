import { config } from "@/lib/config";

/** One reply, as it is saved. Shared by the form (quick feedback) and the API (the real check). */
export type Rsvp = {
  name: string;
  attending: boolean;
  guests: string[]; // names of the people coming with them. Empty when not attending.
  note: string;
};

export const LIMITS = { name: 80, note: 300 } as const;

/** How many extra guests one reply can add (the replier counts as one of config.rsvp.maxGuests). */
export const MAX_EXTRA_GUESTS = Math.max(0, config.rsvp.maxGuests - 1);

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

/** Names are stored comma-separated in the sheet, so commas inside a name become spaces. */
const cleanName = (v: unknown) => clean(typeof v === "string" ? v.replace(/,/g, " ") : v, LIMITS.name);

export function parseRsvp(input: unknown): ParseResult {
  if (typeof input !== "object" || input === null) return { ok: false, error: "Something went wrong. Please try again." };
  const d = input as Record<string, unknown>;

  // Real guests never see the hidden "website" field. Bots fill it in.
  const bot = typeof d.website === "string" && d.website.trim() !== "";

  const name = cleanName(d.name);
  if (name.length < 2) return { ok: false, error: "Please enter your name." };

  if (d.attending !== "yes" && d.attending !== "no") {
    return { ok: false, error: "Please choose whether you can make it." };
  }
  const attending = d.attending === "yes";

  let guests: string[] = [];
  if (attending) {
    const raw = Array.isArray(d.guests) ? d.guests : [];
    // A guest box left empty is simply ignored
    guests = raw.map(cleanName).filter((g) => g !== "");
    if (guests.length > MAX_EXTRA_GUESTS) {
      return { ok: false, error: `You can add up to ${MAX_EXTRA_GUESTS} ${MAX_EXTRA_GUESTS === 1 ? "guest" : "guests"}.` };
    }
    if (guests.some((g) => g.length < 2)) {
      return { ok: false, error: "Please enter each guest’s full name." };
    }
  }

  return { ok: true, bot, value: { name, attending, guests, note: clean(d.note, LIMITS.note) } };
}
