import { ArrowUpRight, Maximize2 } from "lucide-react";
import { CASE_STUDIES, type CaseStudyId } from "../data/portfolio";
import { M4ArchitectureSchematic } from "./SystemsDiagram";

interface CaseStudiesSectionProps {
  activeId: CaseStudyId;
  onSelect: (id: CaseStudyId) => void;
  onOpenLightbox: (src: string, alt: string) => void;
}

export function CaseStudiesSection({ activeId, onSelect, onOpenLightbox }: CaseStudiesSectionProps) {
  const study = CASE_STUDIES.find((item) => item.id === activeId) ?? CASE_STUDIES[0];
  const primaryFitClass =
    study.primaryFit === "contain" ? "bg-[#191D21] object-contain p-3" : "object-cover";
  const secondaryFitClass =
    study.secondaryFit === "contain" ? "object-contain p-2" : "object-cover";

  return (
    <section id="work" className="border-b border-[#E2DDD3] bg-[#F7F5F0] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-wider text-[#BE381B]">
              Case studies · Outcomes &amp; systems
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-[#111315] sm:text-4xl lg:text-5xl">
              Six builds and operating mandates, start to finish.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-6 text-[#4C5258] sm:text-base">
              Real product systems, regulated broker work, pre-launch scale, and honest unit-economics calls.
            </p>
          </div>
        </div>

        <div
          role="group"
          aria-label="Case study selector"
          className="mt-9 flex flex-wrap gap-2"
        >
          {CASE_STUDIES.map((item) => {
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => onSelect(item.id)}
                className={`rounded border px-3.5 py-2.5 text-left text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? "border-[#111315] bg-[#111315] text-white"
                    : "border-[#D4CEC2] bg-white text-[#2F3439] hover:border-[#BE381B] hover:text-[#111315]"
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        <article
          key={study.id}
          className="reveal-panel mt-8 overflow-hidden rounded-lg border border-[#DCD6CA] bg-white"
        >
          <div className="border-b border-[#E2DDD3] bg-[#FAF8F4] px-6 py-5 sm:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#1C6B52]">
                  {study.eyebrow}
                </p>
                <h3 className="mt-1 text-2xl font-bold text-[#111315] sm:text-3xl">{study.name}</h3>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded border border-[#DCD6CA] bg-white px-2.5 py-1 font-mono text-xs text-[#4C5258]">
                  {study.period}
                </span>
                <span className="rounded bg-[#EFECE5] px-2.5 py-1 font-mono text-xs font-medium text-[#111315]">
                  {study.statusTag}
                </span>
              </div>
            </div>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {study.stats.map((stat) => (
                <div
                  key={stat}
                  className="rounded border border-[#E2DDD3] bg-white px-3.5 py-2.5 font-mono text-xs font-semibold text-[#111315] tabular-nums"
                >
                  {stat}
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <div className="mb-8 grid gap-5 lg:grid-cols-12">
              {study.diagramMode === "m4-architecture" ? (
                <>
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(study.primaryImage, study.primaryAlt)}
                    className="group relative flex flex-col overflow-hidden rounded-lg border border-[#E2DDD3] bg-[#111315] text-left lg:col-span-5"
                    aria-label={`Open full preview: ${study.primaryAlt}`}
                  >
                    <img
                      src={study.primaryImage}
                      alt={study.primaryAlt}
                      width={study.primaryWidth}
                      height={study.primaryHeight}
                      loading="lazy"
                      decoding="async"
                      className={`h-72 w-full ${primaryFitClass} transition-transform duration-300 group-hover:scale-[1.02] sm:h-80`}
                    />
                    {study.primaryCaption ? (
                      <div className="w-full border-t border-[#2A3036] bg-[#16191D] px-3 py-2 font-mono text-[11px] text-[#C4CCD4]">
                        {study.primaryCaption}
                      </div>
                    ) : null}
                    <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#111315]/80 text-white">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>
                  <div className="lg:col-span-7">
                    <M4ArchitectureSchematic />
                  </div>
                </>
              ) : study.secondaryImage ? (
                <>
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(study.primaryImage, study.primaryAlt)}
                    className="group relative overflow-hidden rounded-lg border border-[#E2DDD3] bg-[#F7F5F0] text-left lg:col-span-7"
                    aria-label={`Open full preview: ${study.primaryAlt}`}
                  >
                    <img
                      src={study.primaryImage}
                      alt={study.primaryAlt}
                      width={study.primaryWidth}
                      height={study.primaryHeight}
                      loading="lazy"
                      decoding="async"
                      className={`h-72 w-full ${primaryFitClass} transition-transform duration-300 group-hover:scale-[1.02] sm:h-80`}
                    />
                    <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#111315]/80 text-white">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox(study.secondaryImage!, study.secondaryAlt ?? `${study.name} proof`)
                    }
                    className="group relative overflow-hidden rounded-lg border border-[#E2DDD3] bg-[#191D21] text-left lg:col-span-5"
                    aria-label={`Open full preview: ${study.secondaryAlt ?? `${study.name} proof`}`}
                  >
                    <img
                      src={study.secondaryImage}
                      alt={study.secondaryAlt ?? `${study.name} secondary proof`}
                      width={study.secondaryWidth}
                      height={study.secondaryHeight}
                      loading="lazy"
                      decoding="async"
                      className={`h-72 w-full ${secondaryFitClass} transition-transform duration-300 group-hover:scale-[1.02] sm:h-80`}
                    />
                    <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#111315]/80 text-white">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenLightbox(study.primaryImage, study.primaryAlt)}
                  className="group relative overflow-hidden rounded-lg border border-[#E2DDD3] bg-[#F7F5F0] text-left lg:col-span-12"
                  aria-label={`Open full preview: ${study.primaryAlt}`}
                >
                  <img
                    src={study.primaryImage}
                    alt={study.primaryAlt}
                    width={study.primaryWidth}
                    height={study.primaryHeight}
                    loading="lazy"
                    decoding="async"
                    className={`h-80 w-full ${primaryFitClass} transition-transform duration-300 group-hover:scale-[1.02]`}
                  />
                  <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#111315]/80 text-white">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
              )}
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-5">
                <div className="rounded-lg border border-[#E2DDD3] bg-[#FAF8F4] p-5">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#BE381B]">
                    The problem
                  </h4>
                  <p className="mt-3 text-sm leading-7 text-[#2F3439]">{study.problem}</p>
                </div>

                <div className="rounded-lg border border-[#D4CEC2] bg-[#EFECE5] p-5">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#111315]">
                    Outcomes
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {study.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5 text-sm leading-6 text-[#111315]">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1C6B52]" aria-hidden="true" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-[#BE381B]/30 bg-[#FDF5F3] p-5">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#BE381B]">
                    Lesson
                  </h4>
                  <p className="mt-2.5 text-sm leading-6 text-[#2F3439]">{study.lesson}</p>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-lg border border-[#E2DDD3] bg-white p-5 sm:p-6 lg:col-span-7">
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1C6B52]">
                    What I built and changed
                  </h4>
                  <ul className="mt-4 space-y-3.5">
                    {study.builtAndChanged.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-sm leading-7 text-[#2F3439]">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-sm bg-[#BE381B]" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {study.links && study.links.length > 0 ? (
                  <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[#E2DDD3] pt-5">
                    {study.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 rounded border border-[#111315] bg-white px-3.5 py-2 font-mono text-xs font-semibold text-[#111315] transition-colors hover:bg-[#111315] hover:text-white"
                      >
                        {link.label}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
