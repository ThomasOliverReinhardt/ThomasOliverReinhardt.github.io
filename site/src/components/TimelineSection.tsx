import { useState } from "react";
import { TIMELINE_ITEMS } from "../data/portfolio";

export function TimelineSection() {
  const [activeId, setActiveId] = useState(TIMELINE_ITEMS[0].id);
  const current = TIMELINE_ITEMS.find((item) => item.id === activeId) ?? TIMELINE_ITEMS[0];

  return (
    <section id="timeline" className="border-b border-[#E2DDD3] bg-[#EFECE5] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-wider text-[#BE381B]">
              Career progression · 2014 to 2026
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-[#111315] sm:text-4xl lg:text-5xl">
              From industrial electronics to multi-brand growth and AI systems.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-6 text-[#4C5258] sm:text-base">
              Twelve years spanning a German technical apprenticeship, seven years across TenX and Mimo Capital,
              regulated fintech at M4Markets, and two solo software side projects.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div role="group" aria-label="Career timeline entries" className="flex flex-col gap-2.5 lg:col-span-4">
            {TIMELINE_ITEMS.map((item) => {
              const active = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveId(item.id)}
                  className={`rounded-lg border p-4 text-left transition-all ${
                    active
                      ? "border-[#111315] bg-[#111315] text-white"
                      : "border-[#DCD6CA] bg-white text-[#111315] hover:border-[#BE381B]"
                  }`}
                >
                  <span
                    className={`block font-mono text-xs font-semibold ${
                      active ? "text-[#F07B60]" : "text-[#BE381B]"
                    }`}
                  >
                    {item.period}
                  </span>
                  <span className="mt-1 block font-display text-lg font-bold">{item.organization}</span>
                  <span
                    className={`mt-0.5 block text-xs ${
                      active ? "text-[#C4CCD4]" : "text-[#4C5258]"
                    }`}
                  >
                    {item.role}
                  </span>
                </button>
              );
            })}
          </div>

          <article
            key={current.id}
            className="reveal-panel rounded-lg border border-[#DCD6CA] bg-white p-6 sm:p-8 lg:col-span-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2DDD3] pb-4">
              <span className="font-mono text-xs font-semibold text-[#BE381B]">{current.period}</span>
              <span className="font-mono text-xs text-[#4C5258]">{current.location}</span>
            </div>
            <h3 className="mt-4 text-2xl font-bold text-[#111315] sm:text-3xl">
              {current.organization}
            </h3>
            <p className="mt-1 text-base font-semibold text-[#1C6B52]">{current.role}</p>
            <p className="mt-4 text-base leading-7 text-[#2F3439]">{current.summary}</p>

            <ul className="mt-6 space-y-3">
              {current.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-sm leading-6 text-[#2F3439]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#BE381B]" aria-hidden="true" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            {current.nestedBrands && current.nestedBrands.length > 0 ? (
              <div className="mt-7 border-t border-[#E2DDD3] pt-6">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4C5258]">
                  Brands &amp; projects managed under Mimo Capital
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {current.nestedBrands.map((brand) => (
                    <div
                      key={brand.name}
                      className="rounded-lg border border-[#E2DDD3] bg-[#FAF8F4] p-4"
                    >
                      <span className="block font-mono text-[10px] font-semibold text-[#1C6B52]">
                        {brand.period}
                      </span>
                      <h4 className="mt-1 font-display text-sm font-bold text-[#111315]">
                        {brand.name}
                      </h4>
                      <p className="mt-0.5 font-mono text-[10px] text-[#4C5258]">{brand.role}</p>
                      <p className="mt-2 text-xs leading-5 text-[#2F3439]">{brand.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </article>
        </div>
      </div>
    </section>
  );
}
