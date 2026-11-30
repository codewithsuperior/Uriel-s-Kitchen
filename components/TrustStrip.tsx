import { trustPoints } from "@/lib/content";
import { Icon } from "./Icon";

export function TrustStrip() {
  return (
    <section aria-label="Our standards" className="border-t border-gold-500/30 bg-forest-900 px-4 py-6">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-4 md:grid-cols-4">
        {trustPoints.map((t) => (
          <li key={t.label} className="flex items-center justify-center gap-3 text-cream-100">
            <Icon name={t.icon} className="h-6 w-6 shrink-0 text-gold-400" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">{t.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
