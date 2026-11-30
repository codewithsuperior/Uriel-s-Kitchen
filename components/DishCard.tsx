import Image from "next/image";
import { naira, type Dish } from "@/lib/content";
import { whatsappLink } from "@/lib/site";
import { Icon, WhatsAppIcon } from "./Icon";

/** A single priced dish: photo, optional side inset, description, price and order button. */
export function DishCard({ dish, flip = false }: { dish: Dish; flip?: boolean }) {
  return (
    <article
      id={dish.id}
      className={`grid scroll-mt-40 overflow-hidden border border-gold-500/40 bg-white shadow-sm ${
        flip ? "md:grid-cols-[1fr_1.1fr]" : "md:grid-cols-[1.1fr_1fr]"
      }`}
    >
      <div className={`relative aspect-[4/3] md:aspect-auto md:min-h-[26rem] ${flip ? "md:order-2" : ""}`}>
        {dish.image ? (
          <Image
            src={dish.image.src}
            alt={dish.image.alt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          /* Photo coming soon: branded placeholder */
          <div className="bg-motif absolute inset-0 flex flex-col items-center justify-center gap-3 bg-forest-900 text-center">
            <Icon name="star" className="h-10 w-10 text-gold-400/80" />
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cream-200/80">Photo coming soon</p>
          </div>
        )}
        {dish.side && (
          <figure className="absolute bottom-4 right-4 flex items-center gap-3 rounded-full bg-burgundy-950/85 py-1.5 pl-1.5 pr-4 backdrop-blur">
            <span className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-gold-500">
              <Image
                src={dish.side.src}
                alt={dish.side.alt}
                fill
                sizes="112px"
                className={`object-cover ${dish.side.zoom ? "scale-150" : ""}`}
              />
            </span>
            <figcaption className="max-w-[9rem] text-xs font-semibold leading-tight text-cream-100">
              {dish.side.label}
            </figcaption>
          </figure>
        )}
      </div>

      <div className="flex flex-col p-7 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-forest-700">Signature dish</p>
        <h3 className="mt-2 font-display text-3xl font-semibold leading-tight text-burgundy-900 sm:text-4xl">
          {dish.name}
        </h3>
        <span className="gold-rule mt-4" aria-hidden />
        <p className="mt-4 leading-relaxed text-ink/80">{dish.description}</p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
          {dish.price ? (
            <p className="font-display text-4xl font-semibold text-burgundy-800">{naira(dish.price)}
              {dish.priceUnit && <span className="ml-1 font-sans text-sm font-semibold uppercase tracking-[0.15em] text-ink/60">{dish.priceUnit}</span>}
            </p>
          ) : (
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-burgundy-800">Message us for price</p>
          )}
          <a
            href={whatsappLink(
              `Hello Uriel Cuisine! I'd like to order the ${dish.name}${dish.price ? ` (${naira(dish.price)}${dish.priceUnit ? ` ${dish.priceUnit}` : ""})` : ""}.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm bg-burgundy-800 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-cream-50 transition-colors hover:bg-burgundy-700"
          >
            <WhatsAppIcon className="h-4 w-4 text-gold-400" /> Order this dish
          </a>
        </div>
      </div>
    </article>
  );
}
