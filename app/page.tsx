import { Countdown } from "@/components/invite/Countdown";
import { Details } from "@/components/invite/Details";
import { Envelope } from "@/components/invite/Envelope";
import { FloatingButterflies } from "@/components/invite/Butterfly";
import { GardenDay } from "@/components/invite/GardenDay";
import { Rsvp } from "@/components/invite/Rsvp";
import { eventDate } from "@/lib/event";

export default function Home() {
  return (
    <main className="mx-auto max-w-md overflow-x-clip bg-background shadow-2xl">
      <Envelope />
      <Details />
      <Countdown />
      <GardenDay />
      <Rsvp />
      <footer className="relative overflow-hidden px-6 py-14 text-center">
        <FloatingButterflies count={3} />
        <p className="font-serif text-3xl text-primary">One chapter closed, a whole garden ahead.</p>
        <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.3em] text-muted-foreground">
          Class of {eventDate.year}
        </p>
      </footer>
    </main>
  );
}