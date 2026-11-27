import type { ReactNode } from "react";
import { Butterfly } from "@/components/invite/Butterfly";

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary/80">{children}</p>;
}

export function Divider() {
  return (
    <div className="my-5 flex items-center justify-center gap-3" aria-hidden="true">
      <span className="h-px w-10 bg-sage/40" />
      <Butterfly className="h-5 w-5" color="var(--blush)" />
      <span className="h-px w-10 bg-sage/40" />
    </div>
  );
}
