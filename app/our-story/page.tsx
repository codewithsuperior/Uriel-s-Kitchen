import type { Metadata } from "next";
import { ImageSlot, PageHero, SectionHeading } from "@/components/ui";
import { OrderCTA } from "@/components/OrderCTA";
import { Icon } from "@/components/Icon";
import {
  brandLine,
  brandPhilosophy,
  certifications,
  chef,
  coreValues,
  manifesto,
  mission,
  philosophy,
  purpose,
  vision,
} from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Story",
  description: "Meet Chef Uriel, the heart behind Uriel Cuisine: a story of love, family, faith, intentionality, and excellence.",
};

function PullQuote({ children }: { children: React.ReactNode }) {
  return (
    <blockquote className="my-12 border-y border-gold-500/40 py-8 text-center font-display text-3xl italic leading-snug text-burgundy-800 sm:text-4xl">
      {children}
    </blockquote>
  );
}

export default function OurStory() {
  return (
    <>
      <PageHero eyebrow="Meet Chef Uriel" title="The Heart Behind Uriel Cuisine">
        My name is {site.chef.shortName}.
      </PageHero>

      <article className="px-4 py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1fr_1.6fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <ImageSlot
              image={{ src: chef.photo, alt: chef.alt }}
              label="Portrait of Chef Uriel"
              className="aspect-[4/5]"
              sizes="(min-width: 1024px) 35vw, 100vw"
            />
            <p className="mt-4 text-center font-display text-xl text-burgundy-900">{site.chef.fullName}</p>
            <p className="text-center text-xs uppercase tracking-[0.25em] text-forest-700">Founder &amp; Chef</p>
          </aside>

          <div className="max-w-2xl space-y-6 text-lg leading-relaxed text-ink/85">
            <p className="font-display text-3xl leading-snug text-burgundy-900">
              Uriel Cuisine was not borne out of a desire to simply start a food business. It was borne out of a lifetime
              of experience, a deep love for people, and a divine inspiration.
            </p>
            <p>
              Long before Uriel Cuisine became a brand, cooking was already a part of my identity. As the first daughter in
              an Igbo home, I grew up carrying responsibilities that naturally placed me in the kitchen from a very tender
              age. By the age of ten or eleven, I was already preparing meals for my siblings and family. Like many first
              daughters, I became a caregiver long before I fully understood the weight and beauty of that role.
            </p>
            <p>
              My first meals were not perfect, but they were made with love. And for my age, they were celebrated. Over
              time, cooking became more than a household responsibility, it became my place of comfort, expression,
              healing, and purpose. Through different seasons of life, the kitchen became my sanctuary.
            </p>
            <p>
              What truly fueled my passion, however, was never just the food itself. It was the reaction of the people
              eating it. The smiles. The excitement. The anticipation. There was always a sense of expectation whenever I
              stepped into the kitchen. Family and friends trusted that something special was coming, and seeing the joy my
              food brought to others gave me a sense of fulfillment that words cannot fully describe.
            </p>
            <p>
              Even before attending catering school, I had already learned to prepare a wide variety of dishes,
              particularly traditional Igbo cuisine. Formal culinary training became an opportunity not to start from
              scratch, but to refine and expand what I already knew. Through culinary education and numerous professional
              courses, I explored cuisines from different cultures, including Yoruba and Akwa Ibom delicacies, while
              deepening my understanding of ingredients, spices, techniques, and presentation.
            </p>
            <p>That journey taught me one profound truth:</p>

            <PullQuote>Food is not merely cooked. Food is art.</PullQuote>

            <p className="font-display text-2xl italic text-burgundy-800">
              Food tells stories. Food carries emotions. Food creates memories. Food brings people together.
            </p>
            <p>
              Initially, the business was known as Manas Kitchen. However, as I grew deeper in my walk with the Holy
              Spirit, I received the inspiration that transformed the vision into what is now known as Uriel Cuisine. From
              that moment, this became more than a business venture, it became a calling.
            </p>
            <p>
              At Uriel Cuisine, every dish is created intentionally. Every ingredient is carefully selected. Every spice
              blend is thoughtfully developed, many of them personally crafted through years of experience and
              experimentation. We believe that excellence begins long before the cooking starts, it begins with the care
              taken in sourcing ingredients, the attention given to preparation, and the love poured into every step of the
              process.
            </p>
            <p>
              Our commitment goes beyond taste. We care deeply about the health and well-being of those we serve because we
              believe that health is wealth. We strive to ensure that every meal from Uriel Cuisine nourishes not only the
              body but also the heart.
            </p>
            <p>
              At the center of everything we do is God. We believe that love is the foundation of true hospitality because
              God Himself is love. Every menu, every recipe, every ingredient, every decision, and every meal is approached
              with prayer, intentionality, and excellence.
            </p>

            <div className="my-10 bg-burgundy-900 px-8 py-10 text-cream-100">
              <p className="font-display text-2xl text-gold-400">Uriel Cuisine is not just a food brand.</p>
              <ul className="mt-5 space-y-2 font-display text-xl italic">
                {["love", "family", "faith", "intentionality", "excellence"].map((w) => (
                  <li key={w}>
                    It is a story of <span className="not-italic text-gold-300">{w}</span>.
                  </li>
                ))}
              </ul>
            </div>

            <p>
              Our desire is that when you eat from Uriel Cuisine, you experience more than a meal. We want you to
              experience belonging, comfort, care, and the unmistakable presence of love.
            </p>
            <p>Because at Uriel Cuisine, we do not simply serve food.</p>

            <PullQuote>We serve love on a plate.</PullQuote>
          </div>
        </div>
      </article>

      {/* Training & certifications */}
      <section id="certifications" className="scroll-mt-24 bg-motif bg-burgundy-900 px-4 py-16 sm:py-24">
        <SectionHeading eyebrow="Trained & certified" title="Training & Certifications" tone="dark">
          Formal culinary training became an opportunity to refine and expand what I already knew, from catering and
          baking to pastries, desserts and drinks.
        </SectionHeading>
        <ul className="mx-auto mt-10 sm:mt-14 grid max-w-6xl gap-6 md:grid-cols-2">
          {certifications.map((c) => (
            <li
              key={c.course}
              className={`flex gap-5 border p-7 ${
                "featured" in c && c.featured
                  ? "border-gold-500 bg-burgundy-950/80 shadow-xl shadow-black/30"
                  : "border-gold-500/40 bg-burgundy-950/50"
              }`}
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gold-500 text-burgundy-950">
                <Icon name={c.icon} className="h-6 w-6" />
              </span>
              <div>
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-gold-400">
                  {c.award} · {c.date}
                </p>
                <h3 className="mt-2 font-display text-2xl leading-snug text-cream-50">{c.course}</h3>
                <p className="mt-2 text-sm text-cream-200/85">{c.institution}</p>
                <p className="mt-1 text-sm italic text-cream-200/70">{c.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-cream-100 px-4 py-16 sm:py-24">
        <SectionHeading eyebrow="Our philosophy" title="At Uriel Cuisine, we believe" />
        <div className="mx-auto mt-10 sm:mt-14 grid max-w-6xl gap-6 md:grid-cols-3">
          {philosophy.map((p, i) => (
            <div key={p.title} className="border-t-2 border-gold-500 bg-white p-8 shadow-sm">
              <span className="font-display text-5xl text-gold-500/60">0{i + 1}</span>
              <h3 className="mt-3 font-display text-2xl font-semibold text-burgundy-900">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-ink/75">{p.text}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-10 sm:mt-14 max-w-3xl space-y-5 text-center text-lg leading-relaxed text-ink/80">
          {brandPhilosophy.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="px-4 py-16 sm:py-24">
        <SectionHeading eyebrow="Why we exist" title={brandLine} />
        <div className="mx-auto mt-10 sm:mt-14 grid max-w-6xl gap-6 md:grid-cols-2">
          {[
            { icon: "eye" as const, title: "Our Vision", text: vision, tone: "bg-forest-900" },
            { icon: "target" as const, title: "Our Mission", text: mission, tone: "bg-burgundy-900" },
          ].map((b) => (
            <article key={b.title} className={`bg-motif ${b.tone} p-10 text-cream-100`}>
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-500 text-gold-400">
                <Icon name={b.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-6 font-display text-3xl font-semibold text-gold-400">{b.title}</h3>
              <p className="mt-4 text-lg leading-relaxed text-cream-200/90">{b.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Core values */}
      <section className="bg-cream-100 px-4 py-16 sm:py-24">
        <SectionHeading eyebrow="What guides us" title="Our Core Values" />
        <ul className="mx-auto mt-10 sm:mt-14 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {coreValues.map((v, i) => (
            <li
              key={v.title}
              className={`bg-white p-7 text-center shadow-sm ${i === coreValues.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}`}
            >
              <span
                className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full text-cream-50 ${
                  i % 2 ? "bg-burgundy-800" : "bg-forest-800"
                }`}
              >
                <Icon name={v.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-burgundy-900">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">{v.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Purpose & Manifesto */}
      <section className="bg-motif bg-burgundy-950 px-4 py-16 sm:py-24 text-cream-100">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-400">Our purpose</p>
          <p className="mt-5 font-display text-3xl italic leading-snug text-cream-50 sm:text-4xl">{purpose}</p>
        </div>
        <div className="mx-auto mt-20 max-w-5xl">
          <SectionHeading eyebrow="What we stand for" title="Our Manifesto" tone="dark" />
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {manifesto.beliefs.map((b) => (
              <li key={b.slice(0, 24)} className="flex gap-4 border-l-2 border-gold-500/60 pl-5 leading-relaxed text-cream-200/90">
                <Icon name="heart" className="mt-1 h-4 w-4 shrink-0 text-gold-400" />
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-10 sm:mt-14 text-center font-display text-2xl leading-relaxed sm:text-3xl">
            {manifesto.closing.map((l, i) => (
              <p key={l} className={i === manifesto.closing.length - 1 ? "mt-3 italic text-gold-400" : "text-cream-50"}>
                {l}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:py-24 text-center">
        <div className="mx-auto max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-forest-700">Customer appreciation</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-burgundy-900">
            Thank you for choosing Uriel Cuisine.
          </h2>
          <span className="gold-rule mx-auto mt-5" aria-hidden />
          <p className="mt-6 text-lg leading-relaxed text-ink/80">
            Your support allows us to continue sharing our passion and bringing meaningful food experiences to homes and
            celebrations.
          </p>
          <p className="mt-8 text-sm uppercase tracking-[0.25em] text-ink/60">With love,</p>
          <p className="mt-2 font-display text-4xl italic text-burgundy-800">{site.chef.shortName}</p>
        </div>
      </section>

      <OrderCTA />
    </>
  );
}
