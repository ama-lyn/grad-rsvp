"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import paperImg from "@/assets/envelope-paper.jpg";
import cardImg from "@/assets/hero-garden.jpg";
import { Hero } from "@/components/invite/Hero";
import { initials } from "@/lib/event";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const range = (p: number, start: number, end: number) => clamp((p - start) / (end - start));

/** Full-screen painted envelope that opens as the visitor scrolls. */
export function Envelope() {
  // Fetch the envelope paper straight away, before anything else on the page
  preload(paperImg.src, { as: "image", fetchPriority: "high" });

  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      setP(clamp(-r.top / total));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const seal = range(p, 0, 0.12);
  const flap = range(p, 0.08, 0.4);
  const card = range(p, 0.32, 0.56);
  const slide = range(p, 0.5, 0.78);
  const grow = range(p, 0.56, 0.82);
  const flapGone = range(p, 0.42, 0.55);
  const angle = flap * 180;

  // The solid colour shows while the paper image loads, so nothing behind the envelope can peek through
  const paper = {
    backgroundColor: "#e8dfca",
    backgroundImage: `url(${paperImg.src})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  };

  return (
    <div ref={ref} className="relative h-[340svh]">
      <div className="sticky top-0 h-svh overflow-hidden" style={{ perspective: "1400px" }}>
        <div className="absolute inset-0">
          {/* back of envelope */}
          <div className="absolute inset-0 brightness-90" style={paper} />

          {/* the invitation inside: grows to fill the screen once it is out */}
          <div
            className="absolute overflow-hidden bg-card bg-cover bg-center shadow-2xl"
            style={{
              backgroundImage: `url(${cardImg.src})`,
              top: `${12 * (1 - grow)}%`,
              bottom: `${8 * (1 - grow)}%`,
              left: `${24 * (1 - grow)}px`,
              right: `${24 * (1 - grow)}px`,
              borderRadius: `${4 * (1 - grow)}px`,
              transform: `translateY(${(1 - card) * 25}%)`,
              // Stays hidden until the envelope has started to open, so the invitation is never seen first
              visibility: card > 0 ? "visible" : "hidden",
            }}
          >
            <div className="h-full" style={{ transform: `scale(${0.82 + grow * 0.18})` }}>
              <Hero />
            </div>
          </div>

          {/* front pocket + flap slide away once the card is out */}
          <div className="absolute inset-0" style={{ transform: `translateY(${slide * 105}%)` }}>
            <div className="absolute inset-0 drop-shadow-[0_-4px_10px_rgba(60,50,30,0.18)]">
              <div
                className="absolute inset-0"
                style={{ ...paper, clipPath: "polygon(0 0, 50% 52%, 100% 0, 100% 100%, 0 100%)" }}
              />
            </div>
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M0 100 L50 52 L100 100"
                stroke="currentColor"
                strokeOpacity="0.9"
                className="text-border"
                strokeWidth="1"
                fill="none"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {/* top flap */}
            <div
              className="absolute inset-x-0 top-0 h-[52%] origin-top"
              style={{ transform: `rotateX(${angle}deg)`, zIndex: 10, opacity: 1 - flapGone, transformStyle: "preserve-3d" }}
            >
              <div className="absolute inset-0 drop-shadow-[0_6px_10px_rgba(60,50,30,0.2)]" style={{ backfaceVisibility: "hidden" }}>
                <div
                  className="absolute inset-0 brightness-[1.03]"
                  style={{ ...paper, backgroundSize: "100% 192%", backgroundPosition: "top", clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
                />
                <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    d="M0 0 L50 100 L100 0"
                    stroke="currentColor"
                    strokeOpacity="0.9"
                    className="text-border"
                    strokeWidth="1"
                    fill="none"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </div>
              <div
                className="absolute inset-0 bg-secondary"
                style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", transform: "rotateX(180deg)", backfaceVisibility: "hidden" }}
              />
            </div>
          </div>

          {/* wax seal */}
          <div
            className="pointer-events-none absolute left-1/2 top-[52%] z-20"
            style={{ opacity: 1 - seal, transform: `translate(-50%,-50%) scale(${1 + seal * 0.4})` }}
          >
            <div className="relative grid place-items-center">
              {/* ribbon tails */}
              <svg className="absolute top-12 h-16 w-16" viewBox="0 0 64 64" aria-hidden="true">
                <path d="M22 0 L12 58 L22 50 L30 60 L32 0Z" fill="var(--teal)" />
                <path d="M42 0 L52 58 L42 50 L34 60 L32 0Z" fill="var(--teal)" opacity="0.85" />
              </svg>
              <div className="relative grid h-20 w-20 place-items-center rounded-full bg-primary shadow-xl ring-4 ring-primary/20">
                <div className="grid h-16 w-16 place-items-center rounded-full border border-dashed border-primary-foreground/50">
                  <span className="font-serif text-2xl tracking-wider text-primary-foreground">{initials}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-8 z-20 text-center text-primary" style={{ opacity: 1 - seal }}>
            <p className="text-xs font-medium uppercase tracking-[0.3em]">Scroll to open</p>
            <p className="animate-bob mt-2 text-2xl">↓</p>
          </div>
        </div>
      </div>
    </div>
  );
}
