import Image from "next/image";
import bl from "@/assets/corners/bl.webp";
import br from "@/assets/corners/br.webp";
import tl from "@/assets/corners/tl.webp";
import tr from "@/assets/corners/tr.webp";

/**
 * On a wide screen the painting is not stretched. Its four corners frame the window instead.
 * Each piece is sized from the width of the card around it (cqw) and capped by the window's
 * height (svh), so the flowers never crowd the writing. Hidden on phones, which use the whole painting.
 */
const PIECES = [
  { src: tl, width: 520, place: "left-0 top-0" },
  { src: tr, width: 440, place: "right-0 top-0" },
  { src: bl, width: 560, place: "bottom-0 left-0" },
  { src: br, width: 500, place: "bottom-0 right-0" },
];

export function HeroCorners() {
  return (
    <div
      className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block"
      style={{ ["--s" as string]: "min(0.0519cqw, 0.0828svh)" }}
      aria-hidden="true"
    >
      {PIECES.map((p) => (
        <Image
          key={p.place}
          src={p.src}
          alt=""
          loading="eager"
          fetchPriority="low"
          sizes="30vw"
          className={`absolute h-auto ${p.place}`}
          style={{ width: `calc(${p.width} * var(--s))` }}
        />
      ))}
    </div>
  );
}
