# Graduation RSVP

A mobile-first graduation invite. Guests open an envelope, watch the Lorenz attractor and butterfly curve draw themselves on graph paper, then see the programme, get live directions and RSVP.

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

Edit `lib/config.ts`: name, degree, date and time, venue, coordinates and programme. Search the file for `TODO` to find what still needs real values.

## Change the colours

Everything lives in the first block of `app/globals.css`.

- Swap any of the five pastels (`--lilac`, `--mint`, `--butter`, `--peach`, `--sky`).
- Point `--accent` at a different pastel to recolour buttons and highlights.
- Point `--curve-1`, `--curve-2` and `--curve-3` at any colours to recolour the butterfly and attractor gradient.

Pastels are for strokes and fills only. Text stays `--ink` so it remains readable.
