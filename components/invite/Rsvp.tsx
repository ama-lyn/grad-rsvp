"use client";

import { useState, type FormEvent } from "react";
import { ArrowDown } from "lucide-react";
import { Butterfly } from "@/components/invite/Butterfly";
import { Eyebrow } from "@/components/invite/ui";
import { config } from "@/lib/config";
import { cn } from "@/lib/utils";

export function Rsvp() {
  const [sent, setSent] = useState(false);
  const [attend, setAttend] = useState("yes");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true); // TODO (patch 4): save the reply to Google Sheets
  };

  const opt = (v: string, label: string) => (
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
      {sent ? (
        <div className="mt-10 rounded-xl bg-accent p-6 text-center" role="status">
          <Butterfly className="mx-auto h-12 w-12" color="var(--teal)" />
          <p className="mt-3 font-serif text-2xl">Thank you! Can’t wait to celebrate with you.</p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-10 space-y-6">
          <label className="block">
            <span className="text-sm font-medium">Your name</span>
            <input
              required
              name="name"
              autoComplete="name"
              placeholder="e.g. Nia Wanjiru"
              className="mt-2 w-full rounded-xl border border-border bg-secondary px-4 py-3.5 outline-hidden focus:border-teal"
            />
          </label>
          <fieldset>
            <legend className="text-sm font-medium">Will you join me?</legend>
            <div className="mt-2 grid grid-cols-2 gap-3">
              {opt("yes", "I’ll be there")}
              {opt("no", "I can’t make it")}
            </div>
          </fieldset>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground"
          >
            Send my reply <ArrowDown className="h-4 w-4" />
          </button>
        </form>
      )}
    </section>
  );
}
