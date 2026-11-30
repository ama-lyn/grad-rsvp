import Image from "next/image";
import sealImg from "@/assets/seal.png";
import { cn } from "@/lib/utils";

/**
 * The pink wax seal, with the initial pressed into its blank centre.
 * The picture is assets/seal.png. The letter's colour is --seal-ink in globals.css.
 */
export function WaxSeal({ initials, className }: { initials: string; className?: string }) {
  return (
    <div
      className={cn("relative [container-type:inline-size]", className)}
      style={{ filter: "drop-shadow(0 6px 6px rgb(120 50 55 / 0.35))" }}
      aria-hidden="true"
    >
      <Image src={sealImg} alt="" priority sizes="128px" className="size-full" />
      <span
        className="absolute inset-0 grid place-items-center pb-[2cqw] font-serif text-[36cqw] leading-none text-seal-ink"
        style={{ textShadow: "0 1px 0 rgb(255 255 255 / 0.7), 0 -1px 0 rgb(120 40 50 / 0.22)" }}
      >
        {initials}
      </span>
    </div>
  );
}
