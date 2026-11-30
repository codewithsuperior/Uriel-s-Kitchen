import { Check } from "lucide-react";
import { Icon, type IconName } from "./Icon";
import { naira, subscriptionPlans } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

const toneStyles = {
  forest: { badge: "bg-forest-800", price: "bg-forest-900 text-cream-50", icon: "leaf", border: "border-cream-200" },
  burgundy: { badge: "bg-burgundy-800", price: "bg-burgundy-800 text-cream-50", icon: "utensilsPlain", border: "border-cream-200" },
  gold: {
    badge: "bg-forest-900",
    price: "bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 text-burgundy-950",
    icon: "crown",
    border: "border-gold-500 shadow-xl shadow-burgundy-900/10",
  },
} as const;

/** The three weekly subscription packages, each with its own WhatsApp sign-up message. */
export function PlanCards() {
  return (
    <ul className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
      {subscriptionPlans.map((plan) => {
        const t = toneStyles[plan.tone];
        return (
          <li key={plan.id} id={plan.id} className={`relative flex scroll-mt-28 flex-col border bg-cream-50 p-8 ${t.border}`}>
            {plan.badge && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold-500 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-burgundy-950">
                {plan.badge}
              </span>
            )}

            <div className="text-center">
              <span
                className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold-500 text-gold-400 ${t.badge}`}
              >
                <Icon name={t.icon as IconName} className="h-7 w-7" />
              </span>
              <h3 className="mt-5 font-display text-4xl font-semibold uppercase tracking-wide text-burgundy-900">
                {plan.name}
              </h3>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-600">Package</p>

              <div className={`mt-5 rounded-sm px-4 py-4 ${t.price}`}>
                <p className="font-display text-4xl font-semibold">{naira(plan.price)}</p>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] opacity-80">Weekly</p>
              </div>

              <p className="mt-5 font-display text-xl italic text-burgundy-800">{plan.slogan}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">{plan.summary}</p>
            </div>

            <div className="mt-6 border-t border-gold-500/30 pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-forest-700">What you receive</p>
              <ul className="mt-3 space-y-2 text-sm text-ink/85">
                {plan.includes.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" aria-hidden /> {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 space-y-3 border-t border-gold-500/30 pt-5 text-sm">
              <p className="italic leading-relaxed text-ink/70">
                <span className="not-italic font-semibold text-burgundy-900">The experience: </span>
                {plan.experience}
              </p>
              <p className="leading-relaxed text-ink/70">
                <span className="font-semibold text-burgundy-900">Ideal for: </span>
                {plan.idealFor}
              </p>
            </div>

            <div className="mt-auto pt-7">
              <a
                href={whatsappLink(
                  `Hello Uriel Cuisine! I'd like to subscribe to the ${plan.name} package (${naira(plan.price)} weekly).`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center rounded-sm bg-burgundy-800 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-cream-50 transition-colors hover:bg-burgundy-700"
              >
                Choose {plan.name}
              </a>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
