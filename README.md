# Graduation RSVP

A mobile-first graduation invitation. Guests scroll to open a painted envelope, and the card grows into the invitation: the date, countdown, programme, directions and an RSVP.

Built with Next.js (App Router), React, TypeScript and Tailwind CSS 4.

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm lint
pnpm build
```

This version of Next.js differs from older ones. See `AGENTS.md` and the docs in `node_modules/next/dist/docs/` before changing framework-level code.

## Change the details

Edit `lib/config.ts`: name, degree, date and time, venue, RSVP deadline and programme. Search the file for `TODO` to find what still needs real values. The weekday is worked out from the date, so it is never typed by hand.

## Change the colours

Everything lives at the top of `app/globals.css` as `oklch` tokens (`--primary`, `--teal`, `--blush`, `--lilac`, `--gold`, `--sky` and so on). Change a value there and the whole site follows.

## Change the images

Images live in `assets/`. Replace a file with one of the same name:

- `hero-garden.jpg`: the painted frame behind the hero and the card inside the envelope
- `envelope-paper.jpg`: the envelope paper
- `butterfly.jpg`: the blue butterfly in the hero (its white background is blended away)

## Structure

- `components/invite/`: Envelope (scroll-driven), Hero, Details, Countdown, GardenDay, Rsvp, Butterfly
- `lib/config.ts`: all event details
- `lib/event.ts`: date, initials, name and directions helpers
- `lib/useNow.ts`: ticking clock used by the countdown
- Fonts (Italiana and DM Sans) are self-hosted with Fontsource, so there are no requests to Google.