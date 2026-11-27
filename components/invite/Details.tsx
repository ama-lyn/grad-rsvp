import { CalendarDays, Clock, MapPin } from "lucide-react";
import { Eyebrow } from "@/components/invite/ui";
import { config } from "@/lib/config";
import { eventDate, mapsUrl } from "@/lib/event";

export function Details() {
  const rows = [
    { icon: CalendarDays, label: "The date", value: eventDate.full, sub: "" },
    { icon: Clock, label: "The time", value: config.event.timeLabel, sub: "" },
    { icon: MapPin, label: "The place", value: config.venue.name, sub: config.venue.address },
  ];
  return (
    <section className="px-6 py-16">
      <Eyebrow>A day to celebrate</Eyebrow>
      <h2 className="mt-3 font-serif text-5xl leading-[1.05] text-primary">Here’s to everything ahead.</h2>
      <p className="mt-5 leading-relaxed text-muted-foreground">
        Years of hard work, late nights and big dreams have led to this moment. Like a butterfly finally finding its
        wings, I’d love to celebrate it with the people who made the journey special.
      </p>
      <ul className="mt-10 border-t border-border">
        {rows.map((r) => (
          <li key={r.label} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 border-b border-border py-5">
            <r.icon className="mt-1 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.15em]">{r.label}</p>
              <p className="mt-1 font-serif text-2xl">{r.value}</p>
              {r.sub && <p className="mt-1 text-sm text-muted-foreground">{r.sub}</p>}
            </div>
          </li>
        ))}
      </ul>
      <a
        href={mapsUrl()}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-block text-sm font-medium text-teal underline underline-offset-4"
      >
        Open in maps
      </a>
    </section>
  );
}
