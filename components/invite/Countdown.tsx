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
    <section className="px-6 pb-16 text-center md:px-10 md:pb-28">
      <div className="mx-auto max-w-3xl">
      <Eyebrow>Counting down</Eyebrow>
      <div className="mt-5 grid grid-cols-4 gap-2 md:mt-8 md:gap-5">
        {parts.map((p) => (
          <div key={p.l} className="rounded-xl border border-border bg-secondary py-4 md:rounded-2xl md:py-9">
            <div className="font-serif text-3xl tabular-nums text-primary md:text-6xl">{ready ? p.v : "–"}</div>
            <div className="mt-1 text-[10px] font-medium uppercase tracking-widest text-muted-foreground md:mt-2 md:text-xs">{p.l}</div>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
}
