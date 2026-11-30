import type { Metadata } from "next";
import { Check, Plane } from "lucide-react";
import { Button, ImageSlot, PageHero, SectionHeading } from "@/components/ui";
import { OrderCTA } from "@/components/OrderCTA";
import { promise, services, whyChoose } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Everyday meals, weekday lunch subscriptions in Agbara, event catering and hospitality, and African fusion private dining.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Our services" title="From Our Kitchen to Your Table">
        Everyday meals, meal plans, event catering, and private dining, all cooked with passion and served with love.
      </PageHero>

      <div className="px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-20">
          {services.map((s, i) => (
            <section
              key={s.id}
              id={s.id}
              className="grid scroll-mt-28 items-center gap-10 md:grid-cols-2"
            >
              <ImageSlot
                image={{ src: s.image, alt: s.title }}
                label={s.title}
                className={`aspect-[4/3] ${i % 2 === 1 ? "md:order-2" : ""}`}
                sizes="(min-width: 768px) 50vw, 100vw"
              />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-forest-700">0{i + 1}</p>
                <h2 className="mt-2 font-display text-4xl font-semibold text-burgundy-900">{s.title}</h2>
                <span className="gold-rule mt-4" aria-hidden />
                <p className="mt-5 text-lg leading-relaxed text-ink/80">{s.text}</p>
                {s.list.length > 0 && (
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {s.list.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-ink/85">
                        <Check className="h-4 w-4 shrink-0 text-gold-600" aria-hidden /> {item}
                      </li>
                    ))}
                  </ul>
                )}
                {s.id === "private-dining" && (
                  <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-cream-100 px-4 py-1.5 text-sm text-forest-800">
                    <Plane className="h-4 w-4" aria-hidden /> Available for booking and travel
                  </p>
                )}
                <div className="mt-8">
                  <Button href={whatsappLink(s.message)} variant="burgundy">
                    {s.cta}
                  </Button>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>

      <section className="bg-motif bg-burgundy-900 px-4 py-16 sm:py-24">
        <SectionHeading eyebrow="Why choose us" title="Why Choose Uriel Cuisine?" tone="dark" />
        <ul className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
          {whyChoose.map((w) => (
            <li key={w} className="flex items-center gap-4 border border-gold-500/25 bg-burgundy-950/40 px-6 py-5 text-cream-100">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-500 text-burgundy-950">
                <Check className="h-4 w-4" aria-hidden />
              </span>
              <span className="font-display text-xl">{w}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-4 py-16 sm:py-24 text-center">
        <SectionHeading eyebrow="Our promise" title="More Than Food">
          <p>Every package from Uriel Cuisine carries more than food.</p>
          <p className="mt-6 font-display text-2xl italic leading-relaxed text-burgundy-800">
            It carries a story.
            <br />
            It carries dedication.
            <br />
            It carries love.
          </p>
          <p className="mt-6">
            From our kitchen to your table, we are committed to serving meals that create beautiful memories.
          </p>
        </SectionHeading>
        <div className="mx-auto mt-12 max-w-3xl border border-gold-500/40 bg-cream-100 px-8 py-10">
          <p className="font-display text-2xl text-burgundy-900">{promise.intro}</p>
          <ul className="mt-6 flex flex-wrap justify-center gap-3">
            {promise.points.map((p) => (
              <li
                key={p}
                className="inline-flex items-center gap-2 rounded-full bg-forest-900 px-4 py-2 text-sm text-cream-100"
              >
                <Check className="h-4 w-4 text-gold-400" aria-hidden /> {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <OrderCTA />
    </>
  );
}
