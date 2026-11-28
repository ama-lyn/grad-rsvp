import { config } from "@/lib/config";

const start = new Date(config.event.start);
const fmt = (o: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: config.event.timeZone, ...o }).format(start);

/** Date pieces, worked out from config.event.start so the weekday is never typed by hand. */
export const eventDate = {
  weekday: fmt({ weekday: "long" }),
  day: fmt({ day: "numeric" }),
  month: fmt({ month: "long" }),
  year: fmt({ year: "numeric" }),
  full: fmt({ weekday: "long", day: "numeric", month: "long", year: "numeric" }),
};

export const startMs = start.getTime();

const words = config.name.trim().split(/\s+/);
export const nameLines = [words[0], words.slice(1).join(" ")] as const;
export const initials = words.map((w) => w[0]?.toUpperCase()).slice(0, 2).join("");

/** Directions link: your own Google Maps link, or a search by venue name if none is set. */
export function mapsUrl() {
  const { mapsUrl, lat, lng, name, address } = config.venue;
  if (mapsUrl) return mapsUrl;
  const q = lat !== null && lng !== null ? `${lat},${lng}` : `${name}, ${address}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}
