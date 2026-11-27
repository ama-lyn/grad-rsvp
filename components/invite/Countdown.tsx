"use client";

import { Eyebrow } from "@/components/invite/ui";
import { startMs } from "@/lib/event";
import { useNow } from "@/lib/useNow";

export function Countdown() {
  const now = useNow();
  const ready = now > 0;
  const s = ready ? Math.max(0, Math.floor((startMs - now) / 1000)) : 0;
  const parts = [
    { v: Math.floor(s / 86400), l: "Days" },
    { v: Math.floor((s % 86400) / 3600), l: "Hours" },
    { v: Math.floor((s % 3600) / 60), l: "Mins" },
    { v: s % 60, l: "Secs" },
  ];
  return (
    <section className="px-6 pb-16 text-center">
      <Eyebrow>Counting down</Eyebrow>
      <div className="mt-5 grid grid-cols-4 gap-2">
        {parts.map((p) => (
          <div key={p.l} className="rounded-xl border border-border bg-secondary py-4">
            <div className="font-serif text-3xl tabular-nums text-primary">{ready ? p.v : "–"}</div>
            <div className="mt-1 text-[10px] font-medium uppercase tracking-widest text-muted-foreground">{p.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
