"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * A plate that rotates only while the page scrolls (rotation is tied to
 * scroll position, so it stops when scrolling stops). Shows `src` as the dish
 * when provided; otherwise a decorative gold-and-burgundy charger plate.
 * Respects prefers-reduced-motion.
 */
export function SpinningPlate({ src, alt, degreesPerPixel = 0.3 }: { src?: string; alt: string; degreesPerPixel?: number }) {
  const plate = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (plate.current) plate.current.style.transform = `rotate(${window.scrollY * degreesPerPixel}deg)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [degreesPerPixel]);

  return (
    <div className="relative aspect-square w-full">
      {/* Soft glow ring (static) */}
      <div className="absolute -inset-4 rounded-full bg-gold-500/10 blur-2xl" aria-hidden />
      <div className="absolute -inset-2 rounded-full border border-gold-500/30" aria-hidden />

      <div ref={plate} className="absolute inset-0 will-change-transform" role="img" aria-label={alt}>
        {src ? (
          /* Dish photo fills the whole circle, framed by a thin gold ring */
          <div className="absolute inset-0 overflow-hidden rounded-full shadow-[0_25px_35px_rgba(0,0,0,0.55)] ring-4 ring-gold-500/80">
            <Image
              src={src}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 520px, 90vw"
              className="object-cover object-[50%_50%]"
            />
          </div>
        ) : (
          <DecorativePlate />
        )}
      </div>
    </div>
  );
}

/** Gold-and-burgundy charger plate shown when there is no dish photo. */
function DecorativePlate() {
  return (
    <>
        {/* Charger rim */}
        <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full drop-shadow-[0_25px_35px_rgba(0,0,0,0.55)]" aria-hidden>
          <defs>
            <radialGradient id="rim" cx="50%" cy="45%" r="60%">
              <stop offset="0%" stopColor="#3d0a17" />
              <stop offset="75%" stopColor="#2a0710" />
              <stop offset="100%" stopColor="#14030a" />
            </radialGradient>
            <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ecd7a0" />
              <stop offset="50%" stopColor="#c9a24d" />
              <stop offset="100%" stopColor="#a9843a" />
            </linearGradient>
          </defs>
          <circle cx="200" cy="200" r="198" fill="url(#rim)" />
          <circle cx="200" cy="200" r="192" fill="none" stroke="url(#gold)" strokeWidth="3" />
          <circle cx="200" cy="200" r="150" fill="none" stroke="url(#gold)" strokeWidth="1.5" />
          {/* Rim motif: makes the rotation visible */}
          {Array.from({ length: 24 }).map((_, i) => (
            <g key={i} transform={`rotate(${i * 15} 200 200)`}>
              <path d="M200 14 l6 10 -6 10 -6 -10z" fill="url(#gold)" opacity={i % 2 ? 0.55 : 0.9} />
              <circle cx="200" cy="44" r="1.8" fill="#c9a24d" opacity="0.6" />
            </g>
          ))}
          {/* Green leaf accents */}
          {[0, 120, 240].map((r) => (
            <path
              key={r}
              transform={`rotate(${r} 200 200)`}
              d="M200 160 c10 -14 26 -14 34 -6 c-10 12 -24 14 -34 6z"
              fill="#1f4a36"
              opacity="0.9"
            />
          ))}
        </svg>

        {/* Dish well */}
        <div className="absolute inset-[24%] overflow-hidden rounded-full bg-gradient-to-br from-cream-100 to-cream-200 shadow-[inset_0_6px_18px_rgba(0,0,0,0.35)]">
          <div className="flex h-full w-full items-center justify-center">
            <svg viewBox="0 0 100 100" className="h-2/5 w-2/5 text-burgundy-700/70" aria-hidden>
              <g fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M30 20v22a8 8 0 0 0 16 0V20M38 20v60" />
                <path d="M66 20c-8 4-10 16-10 26 0 6 4 8 10 8v26" />
              </g>
            </svg>
          </div>
        </div>
    </>
  );
}
