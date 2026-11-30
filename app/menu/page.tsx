import type { Metadata } from "next";
import { Button, PageHero, SectionHeading } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { OrderCTA } from "@/components/OrderCTA";
import { dishes, foodBowls, grills, naira, sides, subscriptionPlans, treats, type FoodBowl } from "@/lib/content";
import { DishCard } from "@/components/DishCard";
import { CompactCard } from "@/components/CompactCard";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Menu",
  description:
    "Signature food bowls: Nigerian soups and swallows, stews, jollof and rice bowls, comfort and healthy bowls, plus cakes, small chops, desserts, drinks and grills.",
};

const from = Math.min(...subscriptionPlans.map((p) => p.price));

function MenuGroup({ group, alt, note }: { group: FoodBowl; alt: boolean; note: string }) {
  return (
    <section
      id={group.id}
      className={`scroll-mt-40 overflow-hidden border shadow-sm ${alt ? "border-gold-500/30 bg-cream-100" : "border-cream-200 bg-white"}`}
    >
      <div className="grid md:grid-cols-[15rem_1fr]">
        <header className="bg-motif flex items-center gap-4 bg-burgundy-900 p-8 md:flex-col md:justify-center md:text-center">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-gold-500 text-gold-400">
            <Icon name={group.icon} className="h-7 w-7" />
          </span>
          <h3 className="font-display text-3xl font-semibold text-gold-400">{group.title}</h3>
        </header>
        <div className="p-8">
          <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {group.items.map((item) => (
              <li key={item} className="flex items-baseline gap-3 font-display text-xl text-ink">
                <span className="h-1.5 w-1.5 shrink-0 translate-y-[-0.2em] rotate-45 bg-gold-500" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          {group.extras && (
            <div className="mt-6 border-t border-gold-500/30 pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-forest-700">{group.extraLabel}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.extras.map((x) => (
                  <li key={x} className="rounded-full bg-forest-900 px-3 py-1 text-sm text-cream-100">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Button
              href={whatsappLink(`Hello Uriel Cuisine! I'd like to order from your ${group.title} menu.`)}
              variant="burgundy"
            >
              Order {group.title}
            </Button>
            <span className="text-sm text-ink/60">{note}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function MenuPage() {
  const all = [...foodBowls, ...treats];
  return (
    <>
      <PageHero eyebrow="Our menu" title="Signature Food Bowls">
        Beautifully prepared meals inspired by Nigerian traditions, African flavours, and continental favourites.
      </PageHero>

      <nav aria-label="Menu sections" className="sticky top-20 z-30 border-b border-cream-200 bg-cream-50/95 backdrop-blur">
        <ul className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-3">
          {dishes.length > 0 && (
            <li className="shrink-0">
              <a
                href="#signature-dishes"
                className="inline-flex items-center gap-2 rounded-full border border-gold-500 bg-burgundy-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-cream-50 hover:bg-burgundy-800"
              >
                <Icon name="star" className="h-4 w-4 text-gold-400" /> Signature Dishes
              </a>
            </li>
          )}
          {grills.length > 0 && (
            <li className="shrink-0">
              <a
                href="#grills-party-packs"
                className="inline-flex items-center gap-2 rounded-full border border-gold-500 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-burgundy-900 hover:bg-cream-100"
              >
                <Icon name="star" className="h-4 w-4 text-gold-600" /> Grills & Party Packs
              </a>
            </li>
          )}
          {sides.length > 0 && (
            <li className="shrink-0">
              <a
                href="#signature-sides"
                className="inline-flex items-center gap-2 rounded-full border border-gold-500 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-burgundy-900 hover:bg-cream-100"
              >
                <Icon name="star" className="h-4 w-4 text-gold-600" /> Signature Sides
              </a>
            </li>
          )}
          {all.map((b) => (
            <li key={b.id} className="shrink-0">
              <a
                href={`#${b.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-burgundy-800/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-burgundy-900 hover:border-gold-500 hover:bg-cream-100"
              >
                <Icon name={b.icon} className="h-4 w-4 text-gold-600" /> {b.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {dishes.length > 0 && (
        <section id="signature-dishes" className="scroll-mt-32 bg-cream-100 px-4 py-14 sm:py-20">
          <SectionHeading eyebrow="Chef Uriel's specials" title="Signature Dishes">
            Individually priced dishes, freshly prepared to order.
          </SectionHeading>
          <div className="mx-auto mt-10 max-w-5xl space-y-8 sm:mt-12">
            {dishes.map((d, i) => (
              <DishCard key={d.id} dish={d} flip={i % 2 === 1} />
            ))}
          </div>
        </section>
      )}

      {grills.length > 0 && (
        <section id="grills-party-packs" className="scroll-mt-32 px-4 py-14 sm:py-20">
          <SectionHeading eyebrow="Sold by the kilo or pack" title="Grills & Party Packs">
            Grilled and fried chicken and turkey, perfect for parties, family trays and gatherings.
          </SectionHeading>
          <div className="mx-auto mt-10 flex max-w-5xl flex-wrap justify-center gap-6 sm:mt-12">
            {grills.map((g) => (
              <div key={g.id} className="flex w-full sm:w-[calc(50%-0.75rem)] md:w-[calc(33.333%-1rem)]">
                <CompactCard item={g} label="Grills & party packs" />
              </div>
            ))}
          </div>
        </section>
      )}

      {sides.length > 0 && (
        <section id="signature-sides" className="scroll-mt-32 bg-cream-100 px-4 py-14 sm:py-20">
          <SectionHeading eyebrow="Perfect pairings" title="Signature Sides">
            Freshly made sides to complete your meal, or to enjoy on their own.
          </SectionHeading>
          <div className="mx-auto mt-10 flex max-w-5xl flex-wrap justify-center gap-6 sm:mt-12">
            {sides.map((s) => (
              <div key={s.id} className="flex w-full sm:w-[calc(50%-0.75rem)] md:w-[calc(33.333%-1rem)]">
                <CompactCard item={s} label="Signature side" />
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="px-4 py-14 sm:py-20">
        <h2 className="sr-only">Signature food bowls</h2>
        <aside className="mx-auto mb-10 flex max-w-5xl flex-col gap-4 border border-gold-500/40 bg-forest-900 p-6 text-cream-100 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-2xl text-gold-400">Also available as Weekend Food Bowls</p>
            <p className="mt-1 text-sm text-cream-200/85">
              Subscribers can extend their convenience into Saturday and Sunday. Ordered separately from the weekday
              subscription; prices depend on the bowl, meal combination and portion size.
            </p>
          </div>
          <Button
            href={whatsappLink("Hello Uriel Cuisine! I'd like to order weekend food bowls.")}
            className="shrink-0"
          >
            Order Weekend Bowls
          </Button>
        </aside>
        <div className="mx-auto max-w-5xl space-y-10">
          {foodBowls.map((bowl, i) => (
            <MenuGroup key={bowl.id} group={bowl} alt={i % 2 === 1} note="Message us for today's prices and availability." />
          ))}
        </div>
      </div>

      {/* Desserts, drinks & small chops */}
      <section id="desserts-drinks-small-chops" className="scroll-mt-32 bg-cream-100 px-4 py-16 sm:py-24">
        <SectionHeading eyebrow="Sweet treats & refreshments" title="Desserts, Drinks & Small Chops">
          Cakes, pastries, small chops, desserts, drinks and grills, made with the same care as every meal. Available to
          order and for events.
        </SectionHeading>
        <div className="mx-auto mt-10 sm:mt-14 max-w-5xl space-y-10">
          {treats.map((t, i) => (
            <MenuGroup key={t.id} group={t} alt={i % 2 === 0} note="Available on request. Message us for prices." />
          ))}
        </div>
      </section>

      {/* Subscription teaser */}
      <section className="bg-motif bg-forest-900 px-4 py-14 sm:py-20 text-center">
        <SectionHeading eyebrow="Eat well all week" title="Prefer a weekly plan?" tone="dark">
          Our Lite, Standard and Elite packages start from {naira(from)} a week: five fresh weekday meals, delivered
          around 12 noon, from a four-week rotating menu.
        </SectionHeading>
        <div className="mt-8">
          <Button href="/meal-plans">See Plans &amp; Prices</Button>
        </div>
      </section>

      {/* Custom & catalogue */}
      <section className="px-4 py-14 sm:py-20 text-center">
        <SectionHeading eyebrow="Something special in mind?" title="Custom Menus">
          Custom menu options are available for events and special requests. You can also browse our dishes in our
          WhatsApp catalogue.
        </SectionHeading>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href={site.contact.whatsappCatalog} variant="burgundy">
            Browse Our WhatsApp Catalogue
          </Button>
          <Button href="/services#catering" variant="outline" className="!text-burgundy-800">
            Event Catering
          </Button>
        </div>
      </section>

      <OrderCTA />
    </>
  );
}
