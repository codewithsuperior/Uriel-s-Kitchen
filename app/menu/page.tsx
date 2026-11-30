import type { Metadata } from "next";
import { Button, ImageSlot, PageHero, SectionHeading } from "@/components/ui";
import { OrderCTA } from "@/components/OrderCTA";
import { featuredMenu, signatureMeals } from "@/lib/content";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Menu",
  description:
    "Traditional Igbo delicacies, Nigerian rice dishes, soups and swallows, continental meals, and signature catering packages.",
};

export default function MenuPage() {
  return (
    <>
      <PageHero eyebrow="Our menu" title="A Variety of Delicious Delicacies">
        Enjoy beautifully prepared meals inspired by Nigerian traditions, African flavours, and continental favourites.
      </PageHero>

      <section className="px-4 py-24">
        <SectionHeading eyebrow="Signature meals" title="From Our Kitchen" />
        <ul className="mx-auto mt-14 grid max-w-6xl gap-px overflow-hidden border border-cream-200 bg-cream-200 sm:grid-cols-2 lg:grid-cols-3">
          {signatureMeals.map((m) => (
            <li key={m.title} className="bg-white p-8">
              <h3 className="font-display text-2xl font-semibold text-burgundy-900">{m.title}</h3>
              <p className="mt-2 text-ink/70">{m.text}</p>
            </li>
          ))}
          <li className="flex flex-col justify-center bg-forest-900 p-8 text-cream-100">
            <p className="font-display text-2xl text-gold-400">Something special in mind?</p>
            <p className="mt-2 text-sm text-cream-200/85">Custom menu options are available for events and special requests.</p>
          </li>
        </ul>
        <div className="mt-10 text-center">
          <Button href={site.contact.whatsappCatalog} variant="burgundy">
            Browse Our WhatsApp Catalogue
          </Button>
        </div>
      </section>

      {featuredMenu.map((cat, i) => (
        <section
          key={cat.slug}
          id={cat.slug}
          className={`scroll-mt-24 px-4 py-20 ${i % 2 === 0 ? "bg-motif bg-burgundy-900" : "bg-cream-100"}`}
        >
          <SectionHeading eyebrow="Featured" title={cat.title} tone={i % 2 === 0 ? "dark" : "light"}>
            {cat.blurb}
          </SectionHeading>
          <ul className={`mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-4 ${cat.items.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
            {cat.items.map((item) => (
              <li key={item.name}>
                <ImageSlot image={item.image} label={item.name} className="aspect-square" sizes="(min-width: 768px) 25vw, 50vw" />
                <p className={`mt-3 text-center font-display text-xl ${i % 2 === 0 ? "text-cream-50" : "text-burgundy-900"}`}>
                  {item.name}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-10 text-center">
            <Button
              href={whatsappLink(`Hello Uriel Cuisine! I'd like to order from your ${cat.title} menu.`)}
              variant={i % 2 === 0 ? "gold" : "burgundy"}
            >
              Order {cat.title}
            </Button>
          </div>
        </section>
      ))}

      <OrderCTA title="Planning an event?" text="Tell us about your occasion and we'll craft a custom menu for you." />
    </>
  );
}
