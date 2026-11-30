import type { Metadata } from "next";
import { BookOpen, Mail, MapPin, Phone } from "lucide-react";
import { SocialIcon, WhatsAppIcon } from "@/components/Icon";
import { Button, PageHero } from "@/components/ui";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Place your order with Uriel Cuisine by phone, WhatsApp, or email.",
};

export default function ContactPage() {
  const { contact } = site;
  const channels = [
    { icon: <Phone className="h-6 w-6" aria-hidden />, label: "Phone", value: contact.phoneDisplay, href: `tel:${contact.phone}` },
    { icon: <WhatsAppIcon className="h-6 w-6" />, label: "WhatsApp", value: "Chat with us", href: whatsappLink() },
    { icon: <BookOpen className="h-6 w-6" aria-hidden />, label: "WhatsApp Catalogue", value: "Browse our dishes", href: contact.whatsappCatalog },
    { icon: <Mail className="h-6 w-6" aria-hidden />, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    ...site.socials.map((s) => ({
      icon: <SocialIcon network={s.network} className="h-6 w-6" />,
      label: s.label,
      value: s.handle,
      href: s.url as string | undefined,
    })),
    { icon: <MapPin className="h-6 w-6" aria-hidden />, label: "Location", value: site.location, href: site.mapsUrl },
  ];

  return (
    <>
      <PageHero eyebrow="Contact us" title="Ready to experience a taste of haven?">
        Place your order today.
      </PageHero>

      <section className="px-4 py-16 sm:py-24">
        <ul className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {channels.map((c) => {
            const inner = (
              <>
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-burgundy-900 text-gold-400 transition-colors group-hover:bg-gold-500 group-hover:text-burgundy-950">
                  {c.icon}
                </span>
                <span className="mt-4 text-xs font-semibold uppercase tracking-[0.3em] text-forest-700">{c.label}</span>
                <span className="mt-1 break-words font-display text-xl text-burgundy-900">{c.value}</span>
              </>
            );
            const cls =
              "group flex h-full flex-col items-center border border-cream-200 bg-white px-6 py-10 text-center shadow-sm transition hover:shadow-xl hover:shadow-burgundy-900/5";
            return (
              <li key={c.label}>
                {c.href ? (
                  <a
                    href={c.href}
                    className={cls}
                    {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mx-auto mt-10 sm:mt-16 max-w-3xl bg-forest-900 px-8 py-12 text-center text-cream-100">
          <h2 className="font-display text-3xl text-gold-400">The quickest way to order</h2>
          <p className="mt-3 text-cream-200/85">
            Send us a WhatsApp message with what you&apos;d like, your delivery location, and your preferred time, and
            we&apos;ll take it from there.
          </p>
          <div className="mt-8">
            <Button href={whatsappLink()}>Order on WhatsApp</Button>
          </div>
        </div>
      </section>
    </>
  );
}
