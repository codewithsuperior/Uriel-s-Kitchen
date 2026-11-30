import Image from "next/image";
import { naira } from "@/lib/content";
import { whatsappLink } from "@/lib/site";
import { Icon, WhatsAppIcon } from "./Icon";

type CompactItem = {
  id: string;
  name: string;
  description: string;
  price?: number;
  priceUnit?: string;
  image?: { src: string; alt: string };
};

/** A compact priced item (side, grill): photo, name, description, price and order button. */
export function CompactCard({ item, label }: { item: CompactItem; label: string }) {
  const price = item.price ? `${naira(item.price)}${item.priceUnit ? ` ${item.priceUnit}` : ""}` : "";
  return (
    <article id={item.id} className="flex w-full scroll-mt-40 flex-col overflow-hidden border border-gold-500/40 bg-white shadow-sm">
      <div className="relative aspect-square">
        {item.image ? (
          <Image src={item.image.src} alt={item.image.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
        ) : (
          <div className="bg-motif absolute inset-0 flex flex-col items-center justify-center gap-3 bg-forest-900 text-center">
            <Icon name="star" className="h-10 w-10 text-gold-400/80" />
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cream-200/80">Photo coming soon</p>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-forest-700">{label}</p>
        <h3 className="mt-2 font-display text-2xl font-semibold leading-tight text-burgundy-900">{item.name}</h3>
        <p className="mt-3 text-sm leading-relaxed text-ink/80">{item.description}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          {item.price ? (
            <p className="font-display text-3xl font-semibold text-burgundy-800">
              {naira(item.price)}
              {item.priceUnit && (
                <span className="ml-1 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-ink/60">{item.priceUnit}</span>
              )}
            </p>
          ) : (
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-burgundy-800">Message us for price</p>
          )}
          <a
            href={whatsappLink(`Hello Uriel Cuisine! I'd like to order the ${item.name}${price ? ` (${price})` : ""}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm bg-burgundy-800 px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-cream-50 transition-colors hover:bg-burgundy-700"
          >
            <WhatsAppIcon className="h-4 w-4" /> Order
          </a>
        </div>
      </div>
    </article>
  );
}
