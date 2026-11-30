import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Button, PageHero, SectionHeading } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { PlanCards } from "@/components/PlanCards";
import { OrderCTA } from "@/components/OrderCTA";
import { lunchPlan, monthlyRotation, naira, subscriptionPlans, weekdays } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

const from = Math.min(...subscriptionPlans.map((p) => p.price));

export const metadata: Metadata = {
  title: "Meal Plans & Subscriptions",
  description: `Weekly meal subscriptions from ${naira(from)}: Lite, Standard and Elite plans with a 4-week rotating weekday menu. Weekday lunch delivery in Agbara.`,
};

export default function MealPlansPage() {
  return (
    <>
      <PageHero eyebrow="Choose your subscription" title="Meal Plans">
        Fresh, nutritious weekday meals delivered with care, so you can enjoy good food without the stress of cooking.
      </PageHero>

      {/* Plans & prices */}
      <section className="px-4 py-24">
        <SectionHeading eyebrow="Weekly plans" title="Pick the plan that fits your lifestyle" />
        <div className="mt-16">
          <PlanCards />
        </div>
        <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-ink/70">
          Prices are per week. Message us on WhatsApp to choose your plan, delivery days and location, and we&apos;ll
          confirm the details with you.
        </p>
      </section>

      {/* Weekday lunch in Agbara */}
      <section className="bg-cream-100 px-4 py-20">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-forest-700">
              Now serving {lunchPlan.location}
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-burgundy-900">{lunchPlan.title}</h2>
            <span className="gold-rule mt-5" aria-hidden />
            <p className="mt-5 text-lg leading-relaxed text-ink/80">{lunchPlan.text}</p>
          </div>
          <ul className="space-y-3 bg-forest-900 p-8 text-cream-100">
            <li className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">{lunchPlan.schedule}</li>
            {lunchPlan.includes.map((inc) => (
              <li key={inc} className="flex items-center gap-3 font-display text-2xl">
                <Check className="h-5 w-5 shrink-0 text-gold-400" aria-hidden /> {inc}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Monthly rotation */}
      <section className="bg-motif bg-burgundy-950 px-4 py-24">
        <SectionHeading eyebrow="Weekdays monthly subscription" title="This Month's Menu" tone="dark">
          A four-week rotation, Monday to Friday, so every week brings something new to your table.
        </SectionHeading>

        <div className="mx-auto mt-14 max-w-6xl space-y-5">
          {monthlyRotation.map((w) => (
            <article
              key={w.week}
              className="grid overflow-hidden border border-gold-500/40 bg-burgundy-900/60 lg:grid-cols-[13rem_1fr]"
            >
              <header className="flex items-center gap-4 border-b border-gold-500/30 p-6 lg:flex-col lg:justify-center lg:border-b-0 lg:border-r lg:text-center">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-gold-500 text-gold-400">
                  <Icon name={w.icon} className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-3xl font-semibold text-gold-400">Week {w.week}</h3>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream-200/85">{w.theme}</p>
                </div>
              </header>
              <ol className="grid divide-y divide-gold-500/15 sm:grid-cols-5 sm:divide-x sm:divide-y-0">
                {w.meals.map((meal, i) => (
                  <li key={meal} className="flex gap-4 p-5 sm:flex-col sm:gap-2 sm:text-center">
                    <span className="w-24 shrink-0 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-gold-400 sm:w-auto">
                      {weekdays[i]}
                    </span>
                    <span className="font-display text-lg leading-snug text-cream-50">{meal}</span>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button href={whatsappLink("Hello Uriel Cuisine! I'd like to start a weekday meal subscription.")}>
            Start My Subscription
          </Button>
        </div>
      </section>

      <OrderCTA title="Questions about a plan?" text="Chat with us on WhatsApp and we'll help you choose the right one." />
    </>
  );
}
