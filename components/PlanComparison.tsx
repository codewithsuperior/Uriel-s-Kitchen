import { Check, Minus } from "lucide-react";
import { naira, planComparison, subscriptionPlans } from "@/lib/content";

function Cell({ value }: { value: boolean | string }) {
  if (value === true) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gold-500 text-burgundy-950 sm:h-7 sm:w-7">
        <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-label="Included" />
      </span>
    );
  }
  if (value === false) {
    return <Minus className="mx-auto h-4 w-4 text-ink/30" aria-label="Not included" />;
  }
  return <span className="font-display text-sm leading-tight text-burgundy-900 sm:text-lg">{value}</span>;
}

/** Side-by-side package comparison; sized to fit a phone screen without sideways scrolling. */
export function PlanComparison() {
  return (
    <div className="mx-auto max-w-5xl overflow-hidden border border-gold-500/40 bg-white shadow-sm">
      <table className="w-full table-fixed border-collapse text-xs sm:text-sm">
        <caption className="sr-only">Comparison of the Lite, Standard and Elite packages</caption>
        <colgroup>
          <col className="w-[37%] sm:w-[40%]" />
          <col />
          <col />
          <col />
        </colgroup>
        <thead>
          <tr className="bg-burgundy-900 text-cream-50">
            <th scope="col" className="px-3 py-3 text-left text-[0.6rem] font-semibold uppercase tracking-[0.15em] text-gold-400 sm:px-5 sm:py-4 sm:text-xs">
              Included
            </th>
            {subscriptionPlans.map((p) => (
              <th key={p.id} scope="col" className="px-1 py-3 text-center sm:px-4 sm:py-4">
                <span className="block font-display text-lg font-semibold sm:text-2xl">{p.name}</span>
                <span className="block text-[0.6rem] text-gold-300 sm:text-xs">{naira(p.price)}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {planComparison.map((row, i) => (
            <tr key={row.label} className={i % 2 ? "bg-cream-50" : "bg-white"}>
              <th scope="row" className="px-3 py-3 text-left font-medium leading-snug text-ink/85 sm:px-5 sm:py-3.5">
                {row.label}
              </th>
              {row.values.map((v, j) => (
                <td key={j} className="px-1 py-3 text-center sm:px-4 sm:py-3.5">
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
