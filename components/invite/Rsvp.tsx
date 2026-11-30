"use client";

import { useState, type FormEvent } from "react";
import { ArrowDown, Plus, X } from "lucide-react";
import { Butterfly } from "@/components/invite/Butterfly";
import { Eyebrow } from "@/components/invite/ui";
import { config } from "@/lib/config";
import { LIMITS, MAX_EXTRA_GUESTS, parseRsvp } from "@/lib/rsvp-schema";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "sent";

export function Rsvp() {
  const [status, setStatus] = useState<Status>("idle");
  const [attend, setAttend] = useState<"yes" | "no">("yes");
  const [error, setError] = useState("");
  const [guests, setGuests] = useState<string[]>([]);
  const [saved, setSaved] = useState({ first: "", attending: true, guests: [] as string[] });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const f = new FormData(e.currentTarget);
    const payload = {
      name: f.get("name"),
      attending: attend,
      guests: attend === "yes" ? guests : [],
      note: f.get("note"),
      website: f.get("website"), // hidden field, only bots fill it
    };

    const check = parseRsvp(payload);
    if (!check.ok) {
      setError(check.error);
      return;
    }

    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "We couldn’t save your reply just now. Please try again in a moment.");
      }
      setSaved({
        first: check.value.name.split(" ")[0],
        attending: check.value.attending,
        guests: check.value.guests.map((g) => g.split(" ")[0]),
      });
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("idle");
    }
  };

  const opt = (v: "yes" | "no", label: string) => (
    <label
      className={cn(
        "flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-4 text-sm",
        attend === v ? "border-teal bg-background shadow-sm" : "border-primary/25 bg-transparent",
      )}
    >
      <input type="radio" name="attend" value={v} checked={attend === v} onChange={() => setAttend(v)} className="accent-primary" />
      {label}
    </label>
  );

  const field = "mt-2 w-full rounded-xl border border-border bg-secondary px-4 py-3.5 outline-hidden focus:border-teal";

  return (
    <section id="rsvp" className="bg-sky px-6 py-16 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1fr_minmax(0,30rem)] md:items-start md:gap-24">
      <div className="md:sticky md:top-24">
      <Eyebrow>I hope you can make it</Eyebrow>
      <h2 className="mt-3 font-serif text-5xl leading-[1.05] text-primary md:text-6xl lg:text-7xl">Will you be there?</h2>
      <p className="mt-4 text-muted-foreground md:text-lg">
        Let me know by {config.rsvpBy}. It wouldn’t be the same without you there.
      </p>
      </div>

      <div>

      {status === "sent" ? (
        <div className="rounded-xl bg-background p-6 text-center shadow-sm md:p-8" role="status">
          <Butterfly className="mx-auto h-12 w-12" color="var(--teal)" />
          <p className="mt-3 font-serif text-2xl">
            {saved.attending
              ? `Thank you, ${saved.first}! Can’t wait to celebrate with ${
                  saved.guests.length ? `you, ${saved.guests.join(" and ")}` : "you"
                }.`
              : `Thank you for letting me know, ${saved.first}. You’ll be missed.`}
          </p>
        </div>
      ) : (
        <form
          onSubmit={onSubmit}
          onInput={() => error && setError("")}
          noValidate
          className="relative mt-10 space-y-6 md:mt-0"
        >
          <label className="block">
            <span className="text-sm font-medium">Your name</span>
            <input
              required
              name="name"
              autoComplete="name"
              maxLength={LIMITS.name}
              placeholder="e.g. Gwendolyn Amanda"
              className={field}
            />
          </label>

          <fieldset>
            <legend className="text-sm font-medium">Will you join me?</legend>
            <div className="mt-2 grid grid-cols-2 gap-3">
              {opt("yes", "I’ll be there")}
              {opt("no", "I can’t make it")}
            </div>
          </fieldset>

          {attend === "yes" && MAX_EXTRA_GUESTS > 0 && (
            <fieldset>
              <legend className="text-sm font-medium">Who’s coming with you?</legend>
              <p className="mt-1 text-sm text-muted-foreground">
                Add their names so I know everyone who’s coming. You can add up to {MAX_EXTRA_GUESTS}.
              </p>
              {guests.map((g, i) => (
                <div key={i} className="mt-3 flex items-center gap-2">
                  <input
                    value={g}
                    onChange={(e) => setGuests(guests.map((x, j) => (j === i ? e.target.value : x)))}
                    maxLength={LIMITS.name}
                    autoComplete="off"
                    aria-label={`Guest ${i + 1} full name`}
                    placeholder="Guest’s full name"
                    className="w-full rounded-xl border border-border bg-secondary px-4 py-3.5 outline-hidden focus:border-teal"
                  />
                  <button
                    type="button"
                    onClick={() => setGuests(guests.filter((_, j) => j !== i))}
                    aria-label={`Remove guest ${i + 1}`}
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-border bg-secondary"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              ))}
              {guests.length < MAX_EXTRA_GUESTS && (
                <button
                  type="button"
                  onClick={() => setGuests([...guests, ""])}
                  className="mt-3 inline-flex items-center gap-2 rounded-full border border-teal px-4 py-2.5 text-sm font-medium text-teal"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" /> {guests.length ? "Add another guest" : "Add a guest"}
                </button>
              )}
            </fieldset>
          )}

          <label className="block">
            <span className="text-sm font-medium">
              A note for me <span className="font-normal text-muted-foreground">(optional)</span>
            </span>
            <textarea name="note" rows={3} maxLength={LIMITS.note} className={field} />
          </label>

          {/* Honeypot: invisible to people, tempting to bots */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute -left-[9999px] h-0 w-0 opacity-0"
          />

          {error && (
            <p role="alert" className="rounded-xl border border-blush bg-background px-4 py-3 text-sm">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Send my reply"} <ArrowDown className="h-4 w-4" />
          </button>
        </form>
      )}
      </div>
      </div>
    </section>
  );
}
