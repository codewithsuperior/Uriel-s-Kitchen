import { Check, Minus } from "lucide-react";
import { naira, planComparison, subscriptionPlans } from "@/lib/content";

function Cell({ value }: { value: boolean | string }) {
  if (value === true) {
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gold-500 text-burgundy-950">
        <Check className="h-4 w-4" aria-label="Included" />
      </span>
    );
  }
  if (value === false) {
    return <Minus className="mx-auto h-4 w-4 text-ink/30" aria-label="Not included" />;
  }
  return <span className="font-display text-lg text-burgundy-900">{value}</span>;
}

/** Side-by-side package comparison; scrolls horizontally on small screens. */
export function PlanComparison() {
  return (
    <div className="mx-auto max-w-5xl overflow-x-auto border border-gold-500/40 bg-white shadow-sm">
      <table className="w-full min-w-[36rem] border-collapse text-sm">
        <caption className="sr-only">Comparison of the Lite, Standard and Elite packages</caption>
        <thead>
          <tr className="bg-burgundy-900 text-cream-50">
            <th scope="col" className="sticky left-0 z-10 bg-burgundy-900 px-5 py-4 text-left text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              What&apos;s included
            </th>
            {subscriptionPlans.map((p) => (
              <th key={p.id} scope="col" className="px-4 py-4 text-center">
                <span className="block font-display text-2xl font-semibold">{p.name}</span>
                <span className="block text-xs text-gold-300">{naira(p.price)} weekly</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {planComparison.map((row, i) => (
            <tr key={row.label} className={i % 2 ? "bg-cream-50" : "bg-white"}>
              <th
                scope="row"
                className={`sticky left-0 z-10 px-5 py-3.5 text-left font-medium text-ink/85 ${i % 2 ? "bg-cream-50" : "bg-white"}`}
              >
                {row.label}
              </th>
              {row.values.map((v, j) => (
                <td key={j} className="px-4 py-3.5 text-center">
                  <Cell value={v} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
