import Image from "next/image";
import { ArrowDown } from "lucide-react";
import morpho from "@/assets/butterfly.png";
import { FloatingButterflies } from "@/components/invite/Butterfly";
import { Divider, Eyebrow } from "@/components/invite/ui";
import { config } from "@/lib/config";
import { eventDate, nameLines } from "@/lib/event";

/**
 * The invitation itself. It lives inside the envelope: the Envelope supplies the
 * painted background and the card, and this fills it. Sizes use svh so everything
 * fits on short phones as well as tall ones.
 */
export function Hero() {
  return (
    <div className="relative flex h-full flex-col items-center justify-center px-8 py-[6svh] text-center">
      <FloatingButterflies count={3} />
      {/* butterfly.png has a transparent background, so it sits on the painted paper */}
      <Image
        src={morpho}
        alt=""
        loading="eager"
        fetchPriority="low"
        className="animate-float mb-[1svh] w-[clamp(4.5rem,14svh,9rem)] md:w-[clamp(5rem,17svh,11rem)]"
      />
      <Eyebrow>Class of {eventDate.year}</Eyebrow>
      <h1 className="mt-[1.5svh] font-serif text-[clamp(2.6rem,9svh,4.5rem)] md:text-[min(clamp(3.5rem,12svh,7rem),17cqw)] leading-[0.95] text-primary">
        {nameLines[0]}
        <br />
        {nameLines[1]}
      </h1>
      <Divider />
      <p className="font-serif text-[clamp(1.2rem,2.9svh,1.5rem)] md:text-[min(clamp(1.4rem,3.6svh,2.2rem),6.2cqw)] leading-snug text-balance">
        is graduating, come celebrate with us
      </p>
      <p className="mt-[1.5svh] text-sm font-medium md:text-base">{config.degree}</p>
      <p className="max-w-md text-sm text-muted-foreground md:text-base">{config.university}</p>
      <div className="mt-[2.5svh]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em]">{eventDate.weekday}</p>
        <p className="font-serif text-[clamp(2.2rem,5.5svh,3rem)] md:text-[clamp(2.6rem,7svh,4rem)] leading-tight text-teal">{eventDate.day}</p>
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em]">
          {eventDate.month} · {eventDate.year}
        </p>
      </div>
      <a
        href="#rsvp"
        className="mt-[2.5svh] inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground md:px-8 md:py-4 md:text-base"
      >
        Join the celebration <ArrowDown className="h-4 w-4" />
      </a>
    </div>
  );
}
