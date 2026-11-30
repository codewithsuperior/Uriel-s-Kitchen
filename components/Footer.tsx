import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { nav, site, whatsappLink } from "@/lib/site";
import { brandSignoff } from "@/lib/content";
import { SocialIcon, WhatsAppIcon } from "./Icon";
import { Wordmark } from "./Wordmark";

export function Footer() {
  const { contact } = site;
  return (
    <footer className="bg-burgundy-950 text-cream-200">
      <div className="h-1 bg-gradient-to-r from-forest-800 via-gold-500 to-forest-800" aria-hidden />
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-3">
        <div className="flex flex-col items-center gap-4 text-center md:items-start md:text-left">
          <Wordmark size="lg" />
          <p className="font-display text-lg italic leading-snug text-gold-300">
            {brandSignoff.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </p>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex max-w-xs items-start gap-2 text-sm text-cream-200/80 hover:text-gold-300"
          >
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden /> {site.location}
          </a>
        </div>

        <nav aria-label="Footer" className="text-center md:text-left">
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">Explore</h2>
          <ul className="space-y-2">
            {nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-cream-200/80 hover:text-gold-300">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="text-center md:text-left">
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">Get in touch</h2>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={`tel:${contact.phone}`} className="inline-flex items-center gap-2 hover:text-gold-300">
                <Phone className="h-4 w-4 text-gold-500" aria-hidden /> {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-gold-300"
              >
                <WhatsAppIcon className="h-4 w-4 text-gold-500" /> WhatsApp us
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 hover:text-gold-300">
                <Mail className="h-4 w-4 text-gold-500" aria-hidden /> {contact.email}
              </a>
            </li>
          </ul>
          <div className="mt-5 flex justify-center gap-3 md:justify-start">
            {site.socials.map((s) => (
              <a
                key={s.network}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${s.label} ${s.handle}`}
                className="rounded-full border border-gold-600/50 p-2 text-gold-400 hover:bg-gold-500 hover:text-burgundy-950"
              >
                <SocialIcon network={s.network} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-cream-200/10 py-6 text-center text-xs text-cream-200/60">
        © Uriel Cuisine Limited. {site.tagline}.
      </div>
    </footer>
  );
}
