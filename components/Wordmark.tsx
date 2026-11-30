import { site } from "@/lib/site";

/** Text wordmark used until a logo file is supplied. */
export function Wordmark({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <span className="flex flex-col items-center leading-none">
      <span
        className={`font-display font-semibold tracking-[0.08em] text-gold-400 ${size === "lg" ? "text-3xl" : "text-2xl"}`}
      >
        {site.name.toUpperCase()}
      </span>
      <span className="mt-1 text-[0.6rem] uppercase tracking-[0.45em] text-cream-200/80">{site.tagline}</span>
    </span>
  );
}
