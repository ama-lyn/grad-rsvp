"use client";

import { useState, type FormEvent } from "react";
import { ArrowDown } from "lucide-react";
import { Butterfly } from "@/components/invite/Butterfly";
import { Eyebrow } from "@/components/invite/ui";
import { config } from "@/lib/config";
import { LIMITS, parseRsvp } from "@/lib/rsvp-schema";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "sent";

export function Rsvp() {
  const [status, setStatus] = useState<Status>("idle");
  const [attend, setAttend] = useState<"yes" | "no">("yes");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState({ first: "", attending: true });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const f = new FormData(e.currentTarget);
    const payload = {
      name: f.get("name"),
      attending: attend,
      guests: attend === "yes" ? Number(f.get("guests")) : 0,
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
      setSaved({ first: check.value.name.split(" ")[0], attending: check.value.attending });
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
        attend === v ? "border-teal bg-accent" : "border-border bg-secondary",
      )}
    >
      <input type="radio" name="attend" value={v} checked={attend === v} onChange={() => setAttend(v)} className="accent-primary" />
      {label}
    </label>
  );

  const field = "mt-2 w-full rounded-xl border border-border bg-secondary px-4 py-3.5 outline-hidden focus:border-teal";

  return (
    <section id="rsvp" className="px-6 py-16">
      <Butterfly className="h-8 w-8" color="var(--blush)" />
      <div className="mt-3">
        <Eyebrow>I hope you can make it</Eyebrow>
      </div>
      <h2 className="mt-3 font-serif text-5xl leading-[1.05] text-primary">Will you be there?</h2>
      <p className="mt-4 text-muted-foreground">
        Let me know by {config.rsvpBy}. It wouldn’t be the same without you there.
      </p>

      {status === "sent" ? (
        <div className="mt-10 rounded-xl bg-accent p-6 text-center" role="status">
          <Butterfly className="mx-auto h-12 w-12" color="var(--teal)" />
          <p className="mt-3 font-serif text-2xl">
            {saved.attending
              ? `Thank you, ${saved.first}! Can’t wait to celebrate with you.`
              : `Thank you for letting me know, ${saved.first}. You’ll be missed.`}
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-4 text-sm font-medium text-teal underline underline-offset-4"
          >
            Reply for someone else
          </button>
        </div>
      ) : (
        <form
          onSubmit={onSubmit}
          onInput={() => error && setError("")}
          noValidate
          className="relative mt-10 space-y-6"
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

          {attend === "yes" && (
            <label className="block">
              <span className="text-sm font-medium">How many of you are coming?</span>
              <select name="guests" defaultValue="1" className={field}>
                {Array.from({ length: config.rsvp.maxGuests }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n === 1 ? "Just me" : `${n} people, including me`}
                  </option>
                ))}
              </select>
            </label>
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
            <p role="alert" className="rounded-xl border border-blush bg-blush/20 px-4 py-3 text-sm">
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
    </section>
  );
}
