import type { Metadata } from "next";
import { ImageSlot, PageHero, SectionHeading } from "@/components/ui";
import { OrderCTA } from "@/components/OrderCTA";
import { philosophy } from "@/lib/content";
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

      <article className="px-4 py-20">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1fr_1.6fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <ImageSlot
              image={{ alt: "Chef Uriel in an elegant chef coat in her kitchen" }}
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

      <section className="bg-cream-100 px-4 py-24">
        <SectionHeading eyebrow="Our philosophy" title="At Uriel Cuisine, we believe" />
        <div className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-3">
          {philosophy.map((p, i) => (
            <div key={p.title} className="border-t-2 border-gold-500 bg-white p-8 shadow-sm">
              <span className="font-display text-5xl text-gold-500/60">0{i + 1}</span>
              <h3 className="mt-3 font-display text-2xl font-semibold text-burgundy-900">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-ink/75">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-24 text-center">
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
