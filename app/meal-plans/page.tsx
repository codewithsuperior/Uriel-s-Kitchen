import type { Metadata } from "next";
import { CalendarCheck, CalendarDays, Check, Clock } from "lucide-react";
import { Button, PageHero, SectionHeading } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { PlanCards } from "@/components/PlanCards";
import { PlanComparison } from "@/components/PlanComparison";
import { OrderCTA } from "@/components/OrderCTA";
import {
  lunchPlan,
  monthlyRotation,
  naira,
  paymentOptions,
  subscriptionIntro,
  subscriptionPlans,
  subscriptionPromise,
  weekdays,
  weekendBowls,
} from "@/lib/content";
import { whatsappLink } from "@/lib/site";

const prices = subscriptionPlans.map((p) => p.price);

export const metadata: Metadata = {
  title: "Food Subscription & Meal Plans",
  description: `Weekday lunch, thoughtfully handled. Lite, Standard and Elite packages from ${naira(
    Math.min(...prices),
  )} to ${naira(Math.max(...prices))} weekly, delivered Monday to Friday around 12 noon in Agbara.`,
};

export default function MealPlansPage() {
  return (
    <>
      <PageHero eyebrow="Uriel Cuisine Food Subscription" title={subscriptionIntro.headline}>
        {subscriptionPromise.paragraphs[0]}
      </PageHero>

      {/* Packages */}
      <section className="px-4 py-24">
        <SectionHeading eyebrow="Our subscription packages" title="Understanding Our Packages">
          {subscriptionIntro.paragraphs.map((p) => (
            <p key={p.slice(0, 20)} className="mt-3 first:mt-0">
              {p}
            </p>
          ))}
        </SectionHeading>
        <div className="mt-16">
          <PlanCards />
        </div>
      </section>

      {/* Comparison */}
      <section className="bg-cream-100 px-4 py-24">
        <SectionHeading eyebrow="Side by side" title="Compare the Packages" />
        <div className="mt-12">
          <PlanComparison />
        </div>
        <p className="mt-4 text-center text-xs text-ink/55 sm:hidden">Swipe the table sideways to see every package.</p>
      </section>

      {/* Payment */}
      <section className="px-4 py-24">
        <SectionHeading eyebrow="Simple and flexible" title="How Payment Works">
          We offer two payment arrangements.
        </SectionHeading>
        <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
          {paymentOptions.options.map((o, i) => {
            const PayIcon = i === 0 ? CalendarCheck : CalendarDays;
            return (
              <article key={o.title} className="border-t-2 border-gold-500 bg-white p-8 shadow-sm">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest-900 text-gold-400">
                  <PayIcon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-3xl font-semibold text-burgundy-900">{o.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/80">{o.text}</p>
              </article>
            );
          })}
        </div>
        <p className="mx-auto mt-8 flex max-w-3xl items-start justify-center gap-3 text-center text-ink/80">
          <Clock className="mt-1 h-5 w-5 shrink-0 text-gold-600" aria-hidden />
          <span>{paymentOptions.note}</span>
        </p>
        <div className="mt-8 text-center">
          <Button href={whatsappLink("Hello Uriel Cuisine! I'd like to start a weekday food subscription.")}>
            Start on WhatsApp
          </Button>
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
      </section>

      {/* Weekend bowls */}
      <section className="px-4 py-24">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[1fr_1.3fr]">
          <div className="bg-motif flex aspect-square items-center justify-center rounded-full border-2 border-gold-500 bg-burgundy-900 p-10 text-center">
            <div>
              <Icon name="soup" className="mx-auto h-12 w-12 text-gold-400" />
              <p className="mt-4 font-display text-3xl text-cream-50">Saturday &amp; Sunday</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">Ordered separately</p>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-forest-700">{weekendBowls.eyebrow}</p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-burgundy-900 sm:text-5xl">{weekendBowls.title}</h2>
            <span className="gold-rule mt-5" aria-hidden />
            <div className="mt-5 space-y-4 leading-relaxed text-ink/80">
              {weekendBowls.paragraphs.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
            <div className="mt-8">
              <Button href="/menu" variant="burgundy">
                See the Weekend Bowls
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Agbara */}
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

      {/* Promise */}
      <section className="px-4 py-20 text-center">
        <SectionHeading eyebrow="The Uriel Cuisine promise" title="Eating well, without the stress">
          {subscriptionPromise.paragraphs.slice(1).map((p) => (
            <p key={p.slice(0, 20)} className="mt-3 first:mt-0">
              {p}
            </p>
          ))}
        </SectionHeading>
      </section>

      <OrderCTA title={subscriptionPromise.title} text={subscriptionPromise.closing} />
    </>
  );
}
