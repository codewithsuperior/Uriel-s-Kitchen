import type { Metadata } from "next";
import { CalendarCheck, CalendarDays, Check, Clock } from "lucide-react";
import { Button, PageHero, SectionHeading } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { PlanCards } from "@/components/PlanCards";
import { PlanComparison } from "@/components/PlanComparison";
import { RotationTabs } from "@/components/RotationTabs";
import { OrderCTA } from "@/components/OrderCTA";
import {
  lunchPlan,
  naira,
  paymentOptions,
  subscriptionIntro,
  subscriptionPlans,
  subscriptionPromise,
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
      <section className="px-4 py-16 sm:py-24">
        <SectionHeading eyebrow="Our subscription packages" title="Understanding Our Packages">
          {subscriptionIntro.paragraphs.map((p) => (
            <p key={p.slice(0, 20)} className="mt-3 first:mt-0">
              {p}
            </p>
          ))}
        </SectionHeading>
        <div className="mt-10 sm:mt-16">
          <PlanCards />
        </div>
      </section>

      {/* Comparison */}
      <section className="bg-cream-100 px-4 py-16 sm:py-24">
        <SectionHeading eyebrow="Side by side" title="Compare the Packages" />
        <div className="mt-12">
          <PlanComparison />
        </div>
      </section>

      {/* Payment */}
      <section className="px-4 py-16 sm:py-24">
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
      <section className="bg-motif bg-burgundy-950 px-4 py-16 sm:py-24">
        <SectionHeading eyebrow="Weekdays monthly subscription" title="This Month's Menu" tone="dark">
          A four-week rotation, Monday to Friday, so every week brings something new to your table.
        </SectionHeading>

        <div className="mt-10 sm:mt-14">
          <RotationTabs />
        </div>
      </section>

      {/* Weekend bowls */}
      <section className="px-4 py-16 sm:py-24">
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
      <section className="bg-cream-100 px-4 py-14 sm:py-20">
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
      <section className="px-4 py-14 sm:py-20 text-center">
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
