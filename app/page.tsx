import { config } from "@/lib/config";

const swatches = ["bg-lilac", "bg-mint", "bg-butter", "bg-peach", "bg-sky"];

const dateText = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: config.event.timeZone,
}).format(new Date(config.event.start));

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-6 py-16 text-center">
      {/* Temporary palette strip so you can see the theme. Delete once the real sections land. */}
      <div className="mb-8 flex gap-2" aria-hidden="true">
        {swatches.map((s) => (
          <span key={s} className={`${s} size-6 rounded-full border border-ink/10`} />
        ))}
      </div>
      <h1 className="font-serif text-5xl font-bold leading-[1.05] tracking-tight">{config.name}</h1>
      <p className="mt-3 font-medium">{config.degree}</p>
      <p className="text-ink-soft">{config.university}</p>
      <p className="mt-6 rounded-full border-2 border-accent bg-accent-soft px-5 py-2 font-semibold">
        {dateText}, 11:00
      </p>
      <p className="mt-2 text-ink-soft">{config.venue.name}</p>
    </main>
  );
}
