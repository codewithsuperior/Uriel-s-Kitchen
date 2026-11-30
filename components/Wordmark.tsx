import Image from "next/image";
import { site } from "@/lib/site";

/** The circular Uriel Cuisine logo (gold on burgundy). */
export function Logo({ size, priority = false, className = "" }: { size: number; priority?: boolean; className?: string }) {
  return (
    <Image
      src="/images/logo.jpg"
      alt={`${site.name}: ${site.tagline}`}
      width={size}
      height={size}
      priority={priority}
      className={`rounded-full ${className}`}
    />
  );
}

/** Logo mark plus the name in text, for the header and footer. */
export function Wordmark({ size = "md" }: { size?: "md" | "lg" }) {
  const lg = size === "lg";
  return (
    <span className="flex items-center gap-3">
      <Logo size={lg ? 72 : 52} className="ring-1 ring-gold-500/40" />
      <span className="flex flex-col leading-none">
        <span className={`font-display font-semibold tracking-[0.08em] text-gold-400 ${lg ? "text-2xl" : "text-xl"}`}>
          {site.name.toUpperCase()}
        </span>
        <span className="mt-1 text-[0.55rem] uppercase tracking-[0.4em] text-cream-200/80">{site.tagline}</span>
      </span>
    </span>
  );
}
