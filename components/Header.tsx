"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, whatsappLink } from "@/lib/site";
import { Wordmark } from "./Wordmark";

const left = nav.slice(1, 3);
const right = nav.slice(3);

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const linkClass = (href: string) =>
    `relative py-1 text-[0.7rem] font-semibold uppercase tracking-[0.25em] transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-px after:bg-gold-400 after:transition-all ${
      pathname === href
        ? "text-gold-400 after:w-full"
        : "text-cream-100 hover:text-gold-300 after:w-0 hover:after:w-full"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "bg-burgundy-950/95 shadow-lg shadow-black/20 backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <nav aria-label="Primary" className="hidden items-center justify-end gap-10 pr-12 lg:flex">
          {left.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)}>
              {l.label}
            </Link>
          ))}
        </nav>

        <Link href="/" aria-label="Uriel Cuisine home" onClick={() => setOpen(false)}>
          <Wordmark />
        </Link>

        <div className="hidden items-center gap-10 pl-12 lg:flex">
          {right.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)}>
              {l.label}
            </Link>
          ))}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm bg-gold-500 px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-burgundy-950 transition-colors hover:bg-gold-400"
          >
            Order Now
          </a>
        </div>

        <button
          type="button"
          className="rounded p-2 text-cream-100 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="bg-motif h-[calc(100dvh-5rem)] overflow-y-auto bg-burgundy-950 px-6 pb-10 pt-6 lg:hidden"
        >
          <ul className="flex flex-col items-center gap-7">
            {nav.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`font-display text-3xl ${pathname === l.href ? "text-gold-400" : "text-cream-100"}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="pt-4">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm bg-gold-500 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-burgundy-950"
              >
                Order Now
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
