import { Check } from "lucide-react";
import { Icon, type IconName } from "./Icon";
import { naira, planFeatures, subscriptionPlans } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

const toneStyles = {
  forest: { badge: "bg-forest-800", price: "bg-forest-900 text-cream-50", icon: "leaf" },
  burgundy: { badge: "bg-burgundy-800", price: "bg-burgundy-800 text-cream-50", icon: "utensilsPlain" },
  gold: { badge: "bg-forest-900", price: "bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 text-burgundy-950", icon: "crown" },
} as const;

/** The three weekly subscription tiers, each with its own WhatsApp sign-up message. */
export function PlanCards() {
  return (
    <ul className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
      {subscriptionPlans.map((plan) => {
        const t = toneStyles[plan.tone];
        const featured = "featured" in plan && plan.featured;
        return (
          <li
            key={plan.id}
            className={`relative flex flex-col border bg-cream-50 p-8 text-center shadow-sm ${
              featured ? "border-gold-500 shadow-xl shadow-burgundy-900/10 md:-translate-y-3" : "border-cream-200"
            }`}
          >
            {featured && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold-500 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-burgundy-950">
                Most popular
              </span>
            )}
            <span
              className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold-500 text-gold-400 ${t.badge}`}
            >
              <Icon name={t.icon as IconName} className="h-7 w-7" />
            </span>
            <h3 className="mt-5 font-display text-4xl font-semibold uppercase tracking-wide text-burgundy-900">{plan.name}</h3>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-600">Subscription</p>
            <p className="mt-4 text-ink/75">{plan.tagline}</p>

            <ul className="mt-6 space-y-2 text-left text-sm text-ink/85">
              {planFeatures.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-forest-700" aria-hidden /> {f}
                </li>
              ))}
            </ul>

            <div className={`mt-8 rounded-sm px-4 py-4 ${t.price}`}>
              <p className="font-display text-4xl font-semibold">{naira(plan.price)}</p>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] opacity-80">Weekly</p>
            </div>

            <a
              href={whatsappLink(
                `Hello Uriel Cuisine! I'd like to subscribe to the ${plan.name} plan (${naira(plan.price)} weekly).`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center rounded-sm border border-burgundy-800 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-burgundy-800 transition-colors hover:bg-burgundy-800 hover:text-cream-50"
            >
              Choose {plan.name}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
