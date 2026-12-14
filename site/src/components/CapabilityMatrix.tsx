import { useState } from "react";
import { ArrowDownRight } from "lucide-react";
import { ROLE_LENSES, type CaseStudyId, type LensId } from "../data/portfolio";
import { SwissArmyDiagram } from "./SystemsDiagram";

interface CapabilityMatrixProps {
  onSelectStudy: (id: CaseStudyId) => void;
}

export function CapabilityMatrix({ onSelectStudy }: CapabilityMatrixProps) {
  const [activeLens, setActiveLens] = useState<LensId>("operator");
  const current = ROLE_LENSES.find((lens) => lens.id === activeLens) ?? ROLE_LENSES[0];

  function handleJumpToStudy(id: CaseStudyId) {
    onSelectStudy(id);
    const el = document.getElementById("work");
    if (el) {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    }
  }

  return (
    <section id="capabilities" className="border-b border-[#2A3036] bg-[#111315] py-16 text-[#F7F5F0] sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-wider text-[#F07B60]">
              Capability matrix · Swiss army operator
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Pick the problem you need solved.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-6 text-[#A7B0B9] sm:text-base sm:leading-7">
              Community is where I started and still my sharpest instinct. Today I work across reputation governance,
              paid and organic growth, agency audits, product builds, and AI workflows.
            </p>
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter capabilities by role lens"
          className="mt-10 flex flex-wrap gap-2"
        >
          {ROLE_LENSES.map((lens) => {
            const active = lens.id === activeLens;
            return (
              <button
                key={lens.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveLens(lens.id)}
                className={`rounded border px-3.5 py-2.5 text-left text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? "border-[#BE381B] bg-[#BE381B] text-white"
                    : "border-[#2A3036] bg-[#191D21] text-[#D1D5DB] hover:border-[#525A64] hover:text-white"
                }`}
              >
                {lens.label}
              </button>
            );
          })}
        </div>

        <div key={current.id} className="reveal-panel mt-8 grid gap-8 lg:grid-cols-12">
          <div className="rounded-lg border border-[#2A3036] bg-[#191D21] p-6 sm:p-8 lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#34D399]">
              {current.eyebrow}
            </p>
            <h3 className="mt-2.5 text-2xl font-bold leading-snug text-white sm:text-3xl">
              {current.headline}
            </h3>
            <p className="mt-4 text-sm leading-7 text-[#C4CCD4] sm:text-base">{current.summary}</p>

            <div className="mt-6 border-t border-[#2A3036] pt-6">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#A7B0B9]">
                What I own and ship
              </h4>
              <ul className="mt-4 space-y-3">
                {current.whatIOwn.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm leading-6 text-[#E5E7EB]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F07B60]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#2A3036] pt-6">
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#8B9299]">
                  Linked case studies
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {current.linkedStudies.map((study) => (
                    <button
                      key={study.id}
                      type="button"
                      onClick={() => handleJumpToStudy(study.id)}
                      className="inline-flex items-center gap-1 rounded border border-[#343B43] bg-[#111315] px-3 py-1.5 font-mono text-xs text-white transition-colors hover:border-[#F07B60] hover:text-[#F2A18E]"
                    >
                      {study.label}
                      <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="max-w-xs">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#8B9299]">
                  Core stack for this lens
                </span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {current.toolsUsed.map((tool) => (
                    <span
                      key={tool}
                      className="rounded bg-[#111315] px-2 py-1 font-mono text-[10px] text-[#A7B0B9]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <SwissArmyDiagram activeLanes={current.activeLanes} />
          </div>
        </div>
      </div>
    </section>
  );
}
