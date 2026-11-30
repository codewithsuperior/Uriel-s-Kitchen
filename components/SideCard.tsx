import Image from "next/image";
import { naira, type Side } from "@/lib/content";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icon";

/** A compact priced side: photo, name, description, price and order button. */
export function SideCard({ side }: { side: Side }) {
  return (
    <article id={side.id} className="flex w-full scroll-mt-40 flex-col overflow-hidden border border-gold-500/40 bg-white shadow-sm">
      <div className="relative aspect-square">
        <Image src={side.image.src} alt={side.image.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-forest-700">Signature side</p>
        <h3 className="mt-2 font-display text-2xl font-semibold leading-tight text-burgundy-900">{side.name}</h3>
        <p className="mt-3 text-sm leading-relaxed text-ink/80">{side.description}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          {side.price ? (
            <p className="font-display text-3xl font-semibold text-burgundy-800">{naira(side.price)}</p>
          ) : (
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-burgundy-800">Message us for price</p>
          )}
          <a
            href={whatsappLink(
              `Hello Uriel Cuisine! I'd like to order the ${side.name}${side.price ? ` (${naira(side.price)})` : ""}.`,
            )}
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
