import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import type { ImageRef } from "@/lib/content";

type ButtonVariant = "gold" | "cream" | "outline" | "burgundy";

const variants: Record<ButtonVariant, string> = {
  gold: "bg-gold-500 text-burgundy-950 hover:bg-gold-400",
  cream: "bg-cream-100 text-burgundy-900 hover:bg-white",
  outline: "border border-gold-500 text-gold-400 hover:bg-gold-500 hover:text-burgundy-950",
  burgundy: "bg-burgundy-800 text-cream-50 hover:bg-burgundy-700",
};

export function Button({
  href,
  children,
  variant = "gold",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-sm px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] transition-colors ${variants[variant]} ${className}`;
  const external = /^(https?:|mailto:|tel:)/.test(href);
  if (external) {
    return (
      <a
        href={href}
        className={classes}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  tone = "light",
  align = "center",
}: {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  tone?: "light" | "dark";
  align?: "center" | "left";
}) {
  const dark = tone === "dark";
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-2xl`}>
      {eyebrow && (
        <p className={`mb-3 text-xs font-semibold uppercase tracking-[0.35em] ${dark ? "text-gold-400" : "text-forest-700"}`}>
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-4xl font-semibold leading-tight sm:text-5xl ${dark ? "text-cream-50" : "text-burgundy-900"}`}
      >
        {title}
      </h2>
      <span className={`gold-rule mt-5 ${center ? "mx-auto" : ""}`} aria-hidden />
      {children && (
        <div className={`mt-5 text-base leading-relaxed ${dark ? "text-cream-200/85" : "text-ink/75"}`}>{children}</div>
      )}
    </div>
  );
}

/**
 * Shows the photo when `image.src` is set; otherwise a branded placeholder
 * so the layout is complete before real photography arrives.
 */
export function ImageSlot({
  image,
  label,
  className = "",
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority = false,
}: {
  image: ImageRef;
  label?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden bg-burgundy-900 ${className}`}>
      {image.src ? (
        <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <div
          role="img"
          aria-label={image.alt}
          className="bg-motif absolute inset-0 flex items-center justify-center bg-gradient-to-br from-burgundy-600 via-burgundy-800 to-forest-800 p-4 ring-1 ring-inset ring-gold-500/30"
        >
          {label && (
            <span className="text-center font-display text-lg italic text-gold-300/80">{label}</span>
          )}
        </div>
      )}
    </div>
  );
}

export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="bg-motif relative bg-burgundy-900 pb-14 pt-32 text-center sm:pb-20 sm:pt-44">
      <div className="mx-auto max-w-3xl px-4">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.4em] text-gold-400">{eyebrow}</p>
        <h1 className="font-display text-4xl font-semibold leading-tight text-cream-50 sm:text-6xl">{title}</h1>
        <span className="gold-rule mx-auto mt-6" aria-hidden />
        {children && <div className="mt-6 text-base leading-relaxed text-cream-200/85 sm:text-lg">{children}</div>}
      </div>
    </section>
  );
}
