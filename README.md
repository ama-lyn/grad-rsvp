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
- `lib/rsvp-schema.ts`, `lib/rsvp.ts` and `app/api/rsvp/route.ts`: checking and saving replies
- `docs/apps-script.gs`: the script that goes in your Google Sheet
- Fonts (Italiana and DM Sans) are self-hosted with Fontsource, so there are no requests to Google.

## Collecting RSVPs in Google Sheets

Replies go from the form to `/api/rsvp`, which checks them and sends them to a small Google Apps Script attached to your sheet. The script's address and a shared secret stay on the server, so guests never see them.

1. Create a new Google Sheet.
2. In the sheet, open **Extensions > Apps Script**. Delete the code that is there, paste in the contents of `docs/apps-script.gs`, and save.
3. Open **Project Settings**, scroll to **Script properties**, and add a property named `RSVP_SECRET` with a long random value. Keep a copy.
4. Click **Deploy > New deployment**, choose the type **Web app**, set **Execute as: Me** and **Who has access: Anyone**, then deploy. Approve the permissions when asked. (Google shows an "unverified app" warning for your own script. Choose **Advanced**, then **Go to project**. The script is limited to this one sheet by the `@OnlyCurrentDoc` line at its top, so Google should not ask for access to all your spreadsheets. If it does, that line is missing.) Copy the **Web app URL**, which ends in `/exec`.
5. Copy `.env.example` to `.env.local` and fill in both values:
   - `GOOGLE_SHEETS_WEBHOOK_URL`: the Web app URL
   - `GOOGLE_SHEETS_SECRET`: the `RSVP_SECRET` value from step 3
6. Restart `pnpm dev` and send a test reply. A row appears in the **Graduation RSVPs** tab, and the **Summary** tab shows the totals and a list of everyone who is coming. Both tabs are created for you.
7. When you deploy the site (for example on Vercel), add the same two variables in the project's environment settings and redeploy.

Good to know:

- If you edit the script later, use **Deploy > Manage deployments > edit > New version**, otherwise the URL keeps running the old code.
- Open the Web app URL in a browser. You should see `RSVP endpoint is running`.
- If you approved the script before adding `@OnlyCurrentDoc`, remove its old access at myaccount.google.com/permissions (find the script by name), then deploy a new version and approve again.
- Without these two variables, replies are not saved. In development the form still works and logs a warning, but on a live site it shows an error so you notice.
- Each reply is one row. The guests a person brings are listed by name in **Guests with them**, and **Party size** counts the person plus their guests.
- The **Summary** tab is filled in by the script, not by formulas, so it keeps working if you rename tabs or use another region setting. It refreshes when a reply arrives, when you open the sheet, and when you edit a reply.
- If the script finds an older layout of the replies tab, it renames it to "... (old layout)" and starts a new one. Nothing is deleted.
- The **Check** column flags names that appear twice. Two different guests with the same name are both counted, so look there before trusting the totals.
- The sheet is private to you. Share it from Google Sheets if family should see the replies.
