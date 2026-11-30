import { FloatingButterflies } from "@/components/invite/Butterfly";
import { Eyebrow } from "@/components/invite/ui";
import { config } from "@/lib/config";

const COLORS = ["var(--lilac)", "var(--blush)", "var(--gold)", "var(--teal)"];

function Flower({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse key={r} cx="20" cy="11" rx="6" ry="9" fill={color} opacity="0.75" transform={`rotate(${r} 20 20)`} />
      ))}
      <circle cx="20" cy="20" r="4" fill="var(--gold)" />
    </svg>
  );
}

export function GardenDay() {
  // Hidden until config.showProgramme is true
  if (!config.showProgramme) return null;

  return (
    <section className="relative overflow-hidden bg-secondary px-6 py-16 md:px-10 md:py-28">
      <FloatingButterflies count={1} />
      <div className="relative mx-auto max-w-6xl">
        <Eyebrow>How the day runs</Eyebrow>
        <h2 className="mt-3 font-serif text-5xl leading-[1.05] text-primary md:text-6xl">A day in the garden</h2>
        <p className="mt-5 leading-relaxed text-foreground/75">A cap toss, a toast and a long, happy afternoon.</p>
        <ol className="mt-10 grid border-t border-primary/15 md:grid-cols-2 md:gap-x-20">
          {config.programme.map((e, i) => (
            <li key={e.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 border-b border-primary/15 py-5">
              <div className="shrink-0">
                <Flower color={COLORS[i % COLORS.length]} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-teal">{e.time}</p>
                <p className="mt-1 font-serif text-2xl leading-tight">{e.title}</p>
                <p className="mt-1 text-sm text-foreground/70">{e.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
