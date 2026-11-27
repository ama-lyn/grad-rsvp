import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

type Props = { className?: string; color?: string; style?: CSSProperties };

/** Small SVG butterfly with flapping wings. */
export function Butterfly({ className, color = "var(--lilac)", style }: Props) {
  return (
    <svg viewBox="0 0 40 32" className={cn(className)} style={style} aria-hidden="true">
      <g className="animate-flap" style={{ transformOrigin: "20px 16px" }}>
        <path d="M20 16 C12 2, 2 2, 3 10 C4 16, 12 17, 20 16Z" fill={color} opacity="0.9" />
        <path d="M20 16 C12 18, 5 24, 9 29 C13 31, 18 24, 20 16Z" fill={color} opacity="0.7" />
        <path d="M20 16 C28 2, 38 2, 37 10 C36 16, 28 17, 20 16Z" fill={color} opacity="0.9" />
        <path d="M20 16 C28 18, 35 24, 31 29 C27 31, 22 24, 20 16Z" fill={color} opacity="0.7" />
      </g>
      <ellipse cx="20" cy="16" rx="1.2" ry="7" fill="var(--foreground)" />
    </svg>
  );
}

const SPOTS = [
  { l: "8%", t: "18%", d: "0s", s: 26, c: "var(--lilac)" },
  { l: "78%", t: "10%", d: "-3s", s: 20, c: "oklch(0.75 0.1 250)" },
  { l: "65%", t: "55%", d: "-6s", s: 24, c: "var(--gold)" },
  { l: "15%", t: "70%", d: "-9s", s: 18, c: "oklch(0.75 0.1 250)" },
  { l: "45%", t: "35%", d: "-11s", s: 16, c: "var(--lilac)" },
];

export function FloatingButterflies({ count = 5 }: { count?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {SPOTS.slice(0, count).map((p, i) => (
        <div key={i} className="animate-drift absolute" style={{ left: p.l, top: p.t, animationDelay: p.d }}>
          <Butterfly color={p.c} style={{ width: p.s, height: p.s }} />
        </div>
      ))}
    </div>
  );
}
