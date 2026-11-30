import { Countdown } from "@/components/invite/Countdown";
import { Details } from "@/components/invite/Details";
import { Envelope } from "@/components/invite/Envelope";
import { FloatingButterflies } from "@/components/invite/Butterfly";
import { GardenDay } from "@/components/invite/GardenDay";
import { Rsvp } from "@/components/invite/Rsvp";
import { eventDate } from "@/lib/event";

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <Envelope />
      <Details />
      <Countdown />
      <GardenDay />
      <Rsvp />
      <footer className="relative overflow-hidden px-6 py-16 text-center md:py-24">
        <FloatingButterflies count={3} />
        <p className="mx-auto max-w-3xl font-serif text-3xl text-balance text-primary md:text-5xl">
          One chapter closed, a whole garden ahead.
        </p>
        <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.3em] text-muted-foreground">
          Class of {eventDate.year}
        </p>
      </footer>
    </main>
  );
}
