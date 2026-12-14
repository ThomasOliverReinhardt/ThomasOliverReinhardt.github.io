import { useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import { CASE_STUDIES, type CaseStudyId } from "../data/portfolio";
import { M4ArchitectureSchematic } from "./SystemsDiagram";

interface CaseStudiesSectionProps {
  activeId: CaseStudyId;
  onSelect: (id: CaseStudyId) => void;
  onOpenLightbox: (src: string, alt: string) => void;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function CaseStudiesSection({ activeId, onSelect, onOpenLightbox }: CaseStudiesSectionProps) {
  const [hoveredId, setHoveredId] = useState<CaseStudyId | null>(null);
  const prefersReduced = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 220, damping: 28 });
  const smoothY = useSpring(pointerY, { stiffness: 220, damping: 28 });

  const study = CASE_STUDIES.find((item) => item.id === activeId) ?? CASE_STUDIES[0];
  const hoveredStudy = hoveredId ? CASE_STUDIES.find((item) => item.id === hoveredId) ?? null : null;

  const primaryFitClass =
    study.primaryFit === "contain" ? "bg-[#0A0B0E] object-contain p-4" : "object-cover";
  const secondaryFitClass =
    study.secondaryFit === "contain" ? "bg-[#12141A] object-contain p-3" : "object-cover";

  function handleLedgerMove(e: MouseEvent<HTMLDivElement>) {
    if (prefersReduced) return;
    pointerX.set(e.clientX + 24);
    pointerY.set(e.clientY - 72);
  }

  return (
    <section id="work" className="border-b border-black/10 bg-white py-20 text-[#0E1117] sm:py-28">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-10">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-bold leading-[1.03] text-[#0E1117] sm:text-5xl lg:text-[3.5rem]">
              Selected work
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-[52ch] text-base leading-7 text-[#525866]">
              Six builds and operating mandates, start to finish. Select any row below to inspect the architecture, execution, and outcomes.
            </p>
          </div>
        </div>

        {/* Editorial Work Ledger with cursor-tracked hover preview */}
        <div
          role="group"
          aria-label="Case study selector"
          onMouseMove={handleLedgerMove}
          onMouseLeave={() => setHoveredId(null)}
          className="relative mt-12 border-t border-black/15"
        >
          {CASE_STUDIES.map((item) => {
            const active = item.id === activeId;
            const dimmed = hoveredId !== null && hoveredId !== item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => onSelect(item.id)}
                onMouseEnter={() => setHoveredId(item.id)}
                className={`tactile-press group grid w-full grid-cols-12 items-baseline gap-3 border-b border-black/10 px-2 py-4 text-left transition-opacity sm:px-3 sm:py-5 ${
                  active ? "bg-[#F5F6F8]" : "hover:bg-[#F5F6F8]/60"
                } ${dimmed ? "opacity-65" : "opacity-100"}`}
              >
                <span
                  className={`col-span-12 text-lg font-semibold sm:col-span-5 sm:text-xl ${
                    active ? "text-[#1644D6]" : "text-[#0E1117] group-hover:text-[#1644D6]"
                  }`}
                >
                  {item.name}
                </span>
                <span className="col-span-12 text-sm text-[#525866] sm:col-span-4">
                  {item.shortScope}
                </span>
                <span className="col-span-9 font-mono text-xs text-[#0E1117] tabular-nums sm:col-span-2 sm:text-right">
                  {item.period}
                </span>
                <span className="col-span-3 flex items-center justify-end gap-1 text-xs font-medium text-[#1644D6] sm:col-span-1">
                  {active ? (
                    "Active"
                  ) : (
                    <ArrowUpRight
                      className="h-4 w-4 opacity-50 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  )}
                </span>
              </button>
            );
          })}

          {hoveredStudy && !prefersReduced ? (
            <motion.div
              aria-hidden="true"
              style={{ left: smoothX, top: smoothY }}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
              className="pointer-events-none fixed z-30 hidden w-64 overflow-hidden rounded-xl bg-[#0A0B0E] shadow-2xl lg:block"
            >
              <img
                src={hoveredStudy.primaryImage}
                alt=""
                width={hoveredStudy.primaryWidth}
                height={hoveredStudy.primaryHeight}
                className={`h-40 w-full ${hoveredStudy.primaryFit === "contain" ? "object-contain p-2" : "object-cover"}`}
              />
              <div className="bg-[#12141A] px-3 py-2 font-mono text-[11px] text-[#E5E7EE] tabular-nums">
                {hoveredStudy.ledgerOutcome}
              </div>
            </motion.div>
          ) : null}
        </div>

        {/* Full-bleed Editorial Mandate Spread (clean transitions without blur; zero eyebrows above h3) */}
        <AnimatePresence mode="wait">
          <motion.article
            key={study.id}
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="mt-14"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-black/10 pb-6">
              <div>
                <h3 className="text-3xl font-bold text-[#0E1117] sm:text-4xl">{study.name}</h3>
                <p className="mt-1.5 text-sm font-medium text-[#525866] sm:text-base">{study.subtitle}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-[#525866] tabular-nums">{study.period}</span>
                <span className="rounded-md border border-black/10 bg-[#F5F6F8] px-3 py-1 text-xs font-medium text-[#0E1117]">
                  {study.statusTag}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 border-b border-black/10 py-5 lg:grid-cols-4">
              {study.stats.map((stat) => (
                <div key={stat} className="text-xs font-medium text-[#0E1117] sm:text-sm">
                  {stat}
                </div>
              ))}
            </div>

            <div className="my-10 grid gap-6 lg:grid-cols-12">
              {study.diagramMode === "m4-architecture" ? (
                <>
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(study.primaryImage, study.primaryAlt)}
                    className="tactile-press media-outline-light group relative flex flex-col overflow-hidden rounded-xl bg-[#0A0B0E] text-left lg:col-span-5"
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
                      <div className="w-full border-t border-white/10 bg-[#12141A] px-4 py-2 text-xs text-[#9CA3B2]">
                        {study.primaryCaption}
                      </div>
                    ) : null}
                    <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0B0E]/85 text-white">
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
                    className="tactile-press media-outline-light group relative overflow-hidden rounded-xl bg-[#F5F6F8] text-left lg:col-span-7"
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
                    <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0B0E]/85 text-white">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox(study.secondaryImage!, study.secondaryAlt ?? `${study.name} proof`)
                    }
                    className="tactile-press media-outline-light group relative overflow-hidden rounded-xl bg-[#12141A] text-left lg:col-span-5"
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
                    <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0B0E]/85 text-white">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenLightbox(study.primaryImage, study.primaryAlt)}
                  className="tactile-press media-outline-light group relative overflow-hidden rounded-xl bg-[#F5F6F8] text-left lg:col-span-12"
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
                  <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0B0E]/85 text-white">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
              )}
            </div>

            <div className="grid gap-10 lg:grid-cols-12">
              <div className="space-y-8 lg:col-span-5">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#525866]">
                    The problem
                  </h4>
                  <p className="mt-3 max-w-[56ch] text-base leading-7 text-[#0E1117]">{study.problem}</p>
                </div>

                <div className="border-t border-black/10 pt-6">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#525866]">
                    Outcomes
                  </h4>
                  <ul className="mt-3 max-w-[68ch] space-y-2.5">
                    {study.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5 text-sm leading-7 text-[#0E1117] sm:text-base">
                        <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F6A51]" aria-hidden="true" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-black/10 pt-6">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#525866]">
                    Lesson
                  </h4>
                  <p className="font-editorial mt-2.5 text-2xl leading-snug text-[#0E1117]">
                    {study.lesson}
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between border-t border-black/10 pt-6 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#525866]">
                    What I built and changed
                  </h4>
                  <ul className="mt-4 max-w-[68ch] space-y-4">
                    {study.builtAndChanged.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-sm leading-7 text-[#0E1117] sm:text-base">
                        <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-sm bg-[#1644D6]" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {study.links && study.links.length > 0 ? (
                  <div className="mt-8 flex flex-wrap gap-3 border-t border-black/10 pt-6">
                    {study.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="tactile-press inline-flex items-center gap-1.5 rounded-md border border-[#0E1117] bg-white px-4 py-2 text-xs font-semibold text-[#0E1117] hover:bg-[#0E1117] hover:text-white"
                      >
                        {link.label}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}
