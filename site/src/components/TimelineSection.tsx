import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { TIMELINE_ITEMS } from "../data/portfolio";
import { RichText } from "./RichText";

interface TimelineSectionProps {
  expanded: boolean;
  onToggle: () => void;
}

export function TimelineSection({ expanded, onToggle }: TimelineSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 70%", "end 80%"],
  });
  const scrollScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="timeline" className="border-b border-black/10 bg-white py-20 text-[#0E1117] sm:py-28">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-10">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-bold leading-[1.03] text-[#0E1117] sm:text-5xl lg:text-[3.5rem]">
              2014 to 2026
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-[52ch] text-base leading-7 text-[#525866]">
              From a German industrial electronics apprenticeship to seven years leading trust and growth across TenX
              and Mimo Capital, regulated fintech at M4Markets, and two measurement and Voice of Customer labs.
            </p>
          </div>
        </div>

        <div
          id="timeline-entries"
          ref={containerRef}
          className={`relative mt-14 pl-6 sm:pl-10 ${
            expanded ? "" : "max-h-[34rem] overflow-hidden sm:max-h-[31rem]"
          }`}
        >
          {/* Scroll-tracked vertical cobalt spine anchored with row ticks */}
          <div className="absolute bottom-0 left-0 top-0 w-px bg-black/10" aria-hidden="true" />
          <motion.div
            style={{ scaleY: prefersReduced ? 1 : scrollScaleY, transformOrigin: "top" }}
            className="absolute bottom-0 left-0 top-0 w-[2px] bg-[#1644D6]"
            aria-hidden="true"
          />

          <div className="divide-y divide-black/10 border-t border-black/10">
            {TIMELINE_ITEMS.map((item) => (
              <article key={item.id} className="relative grid gap-6 py-9 lg:grid-cols-12">
                <span
                  aria-hidden="true"
                  className="absolute -left-6 top-12 h-px w-4 bg-[#1644D6]/50 sm:-left-10 sm:w-6"
                />

                <div className="lg:col-span-4">
                  <h3 className="text-2xl font-bold leading-tight text-[#0E1117]">{item.organization}</h3>
                  <p className="mt-1.5 text-sm font-medium text-[#525866]">{item.role}</p>
                  <p className="mt-2 flex flex-wrap items-center gap-x-2 text-xs text-[#525866]">
                    <span className="font-mono font-medium text-[#0E1117] tabular-nums">{item.period}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.location}</span>
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <p className="max-w-[65ch] text-base leading-7 text-[#525866]">
                    <RichText text={item.summary} />
                  </p>
                  <ul className="mt-4 max-w-[68ch] space-y-2.5">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm leading-7 text-[#525866] sm:text-base">
                        <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1644D6]" aria-hidden="true" />
                        <span>
                          <RichText text={bullet} />
                        </span>
                      </li>
                    ))}
                  </ul>

                  {item.nestedBrands && item.nestedBrands.length > 0 ? (
                    <div className="mt-7 border-t border-black/10 pt-5">
                      <p className="text-xs font-semibold text-[#525866]">
                        Brands and projects managed under Mimo Capital
                      </p>
                      <div className="mt-4 divide-y divide-black/10 border-t border-black/10">
                        {item.nestedBrands.map((brand) => (
                          <div key={brand.name} className="grid gap-2 py-3.5 sm:grid-cols-12">
                            <div className="sm:col-span-4">
                              <h4 className="text-sm font-bold text-[#0E1117]">{brand.name}</h4>
                              <p className="mt-0.5 text-xs text-[#525866]">{brand.role}</p>
                              <p className="mt-0.5 font-mono text-[11px] text-[#525866] tabular-nums">
                                {brand.period}
                              </p>
                            </div>
                            <p className="max-w-[65ch] text-sm leading-6 text-[#525866] sm:col-span-8">
                              <RichText text={brand.detail} />
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              </article>
            ))}
          </div>

          {/* Progressive frosted blur + white veil when collapsed so crawler DOM stays 100% mounted */}
          {!expanded ? (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-44 backdrop-blur-[4px]"
                style={{
                  maskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.85) 55%, black 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.85) 55%, black 100%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-48 bg-gradient-to-t from-white via-white/90 to-transparent"
              />
            </>
          ) : null}
        </div>

        <div className={`flex flex-col items-center gap-2 ${expanded ? "mt-8" : "relative z-30 mt-4"}`}>
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls="timeline-entries"
            onClick={onToggle}
            className="tactile-press inline-flex items-center gap-2 rounded-md border border-[#0E1117] bg-white px-5 py-2.5 text-sm font-semibold text-[#0E1117] hover:bg-[#0E1117] hover:text-white"
          >
            {expanded ? (
              <>
                <span>Collapse chronology</span>
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              </>
            ) : (
              <>
                <span>Show full chronology (2014 to 2026)</span>
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
          {!expanded ? (
            <p className="text-center text-xs text-[#525866]">
              Includes Covesight Limited, Mimo Capital (Aya, ONE OF US.fit, Parallel, Kuma), TenX, and Bühler GmbH
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
