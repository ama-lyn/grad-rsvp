import { parseRsvp } from "@/lib/rsvp-schema";
import { saveRsvp } from "@/lib/rsvp";

const MAX_BODY_BYTES = 4_000;

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) {
    return Response.json({ error: "That reply is too long." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 400 });
  }

  const parsed = parseRsvp(body);
  if (!parsed.ok) return Response.json({ error: parsed.error }, { status: 400 });

  // A bot filled the hidden field: pretend it worked and drop it
  if (parsed.bot) return Response.json({ ok: true });

  try {
    await saveRsvp(parsed.value);
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[rsvp] could not save reply:", err);
    return Response.json(
      { error: "We couldn’t save your reply just now. Please try again in a moment." },
      { status: 502 },
    );
  }
}
