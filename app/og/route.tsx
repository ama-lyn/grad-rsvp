import { readFile } from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import sharp from "sharp";

/**
 * The picture that appears when the link is shared (WhatsApp, iMessage, X...).
 * Served as a small JPEG, because WhatsApp ignores big images.
 * It is built once, when the site is built, and then served as a static file.
 */
const W = 1200;
const H = 630;
const BAND = 165; // height of the painted flower strips at the top and bottom
const FADE = 75; // how far each strip fades into the cream, so there is no hard edge
const CREAM = "#fcf6e6";
const GARDEN_H = Math.round((W * 1672) / 940); // hero-garden.jpg scaled to the card width

const dataUri = (buf: Buffer, type: string) => `data:${type};base64,${buf.toString("base64")}`;

async function renderJpeg(): Promise<string> {
  "use cache";
  cacheLife("max");

  // Literal paths, so only these two files are included when the site is deployed
  const [garden, butterfly] = await Promise.all([
    readFile(path.join(process.cwd(), "assets", "hero-garden.jpg")),
    readFile(path.join(process.cwd(), "assets", "butterfly.png")),
  ]);
  const gardenSrc = dataUri(garden, "image/jpeg");

  const png = new ImageResponse(
    (
      <div style={{ width: W, height: H, display: "flex", position: "relative", background: CREAM }}>
        {/* flowers from the top of the painting, fading into the cream */}
        <div style={{ position: "absolute", top: 0, left: 0, width: W, height: BAND, display: "flex", overflow: "hidden" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={gardenSrc} width={W} height={GARDEN_H} alt="" style={{ position: "absolute", top: 0, left: 0 }} />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              width: W,
              height: FADE,
              display: "flex",
              background: `linear-gradient(to bottom, rgba(252,246,230,0), ${CREAM})`,
            }}
          />
        </div>

        {/* flowers from the bottom of the painting, fading into the cream */}
        <div style={{ position: "absolute", bottom: 0, left: 0, width: W, height: BAND, display: "flex", overflow: "hidden" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={gardenSrc} width={W} height={GARDEN_H} alt="" style={{ position: "absolute", bottom: 0, left: 0 }} />
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: W,
              height: FADE,
              display: "flex",
              background: `linear-gradient(to top, rgba(252,246,230,0), ${CREAM})`,
            }}
          />
        </div>

        {/* centered butterfly */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: W,
            height: H,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={dataUri(butterfly, "image/png")} width={300} height={272} alt="" />
        </div>
      </div>
    ),
    {
      width: W,
      height: H,
    },
  );

  const jpeg = await sharp(Buffer.from(await png.arrayBuffer()))
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();
  return jpeg.toString("base64");
}

export async function GET() {
  const jpeg = Buffer.from(await renderJpeg(), "base64");
  return new Response(new Uint8Array(jpeg), {
    headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=3600, s-maxage=86400" },
  });
}