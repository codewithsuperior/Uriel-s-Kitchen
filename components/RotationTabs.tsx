"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "./Icon";
import { monthlyRotation, rotationPhotos, weekdays } from "@/lib/content";

/** The 4-week subscription menu, one week at a time. */
export function RotationTabs() {
  const [active, setActive] = useState(0);
  const w = monthlyRotation[active];

  return (
    <div className="mx-auto max-w-6xl">
      <div role="tablist" aria-label="Menu week" className="grid grid-cols-4 gap-2">
        {monthlyRotation.map((wk, i) => (
          <button
            key={wk.week}
            type="button"
            role="tab"
            id={`week-tab-${wk.week}`}
            aria-selected={i === active}
            aria-controls="week-panel"
            onClick={() => setActive(i)}
            className={`border px-2 py-3 text-center transition-colors ${
              i === active
                ? "border-gold-500 bg-gold-500 text-burgundy-950"
                : "border-gold-500/40 text-cream-100 hover:border-gold-500"
            }`}
          >
            <span className="block font-display text-xl font-semibold sm:text-2xl">Week {wk.week}</span>
            <span className="hidden text-[0.6rem] font-semibold uppercase tracking-[0.15em] sm:block">{wk.theme}</span>
          </button>
        ))}
      </div>

      <article
        id="week-panel"
        role="tabpanel"
        aria-labelledby={`week-tab-${w.week}`}
        className="mt-4 grid overflow-hidden border border-gold-500/40 bg-burgundy-900/60 lg:grid-cols-[13rem_1fr]"
      >
        <header className="flex items-center gap-4 border-b border-gold-500/30 p-5 lg:flex-col lg:justify-center lg:border-b-0 lg:border-r lg:p-6 lg:text-center">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold-500 text-gold-400 lg:h-14 lg:w-14">
            <Icon name={w.icon} className="h-6 w-6" />
          </span>
          <div>
            <h3 className="font-display text-2xl font-semibold text-gold-400 lg:text-3xl">Week {w.week}</h3>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream-200/85">{w.theme}</p>
          </div>
        </header>
        <ol className="grid divide-y divide-gold-500/15 sm:grid-cols-5 sm:divide-x sm:divide-y-0">
          {w.meals.map((meal, i) => {
            const photo = rotationPhotos[meal];
            return (
              <li key={meal} className="flex items-center gap-4 px-4 py-3 sm:flex-col sm:items-stretch sm:gap-3 sm:p-4 sm:text-center">
                {/* Visual reference: dish photo, or a branded placeholder */}
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full ring-1 ring-gold-500/50 sm:aspect-square sm:h-auto sm:w-full">
                  {photo ? (
                    <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 640px) 180px, 64px" className="object-cover" />
                  ) : (
                    <div className="bg-motif flex h-full w-full items-center justify-center bg-forest-900 text-gold-400/70" aria-hidden>
                      <Icon name={w.icon} className="h-6 w-6 sm:h-8 sm:w-8" />
                    </div>
                  )}
                </div>
                <div className="sm:flex sm:flex-col sm:gap-1">
                  <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold-400">
                    {weekdays[i]}
                  </span>
                  <span className="font-display text-lg leading-snug text-cream-50">{meal}</span>
                </div>
              </li>
            );
          })}
        </ol>
      </article>
    </div>
  );
}
