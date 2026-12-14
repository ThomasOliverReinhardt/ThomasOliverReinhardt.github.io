import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDownRight } from "lucide-react";
import { ROLE_LENSES, type CaseStudyId, type LensId } from "../data/portfolio";
import { RichText } from "./RichText";

interface CapabilityMatrixProps {
  onSelectStudy: (id: CaseStudyId) => void;
  onNavigateTo: (sectionId: string) => void;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function CapabilityMatrix({ onSelectStudy, onNavigateTo }: CapabilityMatrixProps) {
  const [activeLens, setActiveLens] = useState<LensId>("operator");
  const prefersReduced = useReducedMotion();
  const current = ROLE_LENSES.find((lens) => lens.id === activeLens) ?? ROLE_LENSES[0];

  function handleJumpToStudy(id: CaseStudyId) {
    onSelectStudy(id);
    onNavigateTo("work");
  }

  return (
    <section id="capabilities" className="border-b border-white/10 bg-[#0A0B0E] py-20 text-white sm:py-28">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
            <h2 className="text-3xl font-bold leading-[1.03] text-white sm:text-5xl lg:text-[3.5rem]">
              Pick the problem you need solved.
            </h2>
            <p className="mt-5 max-w-[50ch] text-base leading-7 text-[#9CA3B2]">
              Community is where I started and still my sharpest instinct. Today I work across reputation governance,
              paid and organic growth, agency reviews, product builds, and AI workflows.
            </p>

            <div
              role="group"
              aria-label="Filter capabilities by role lens"
              className="mt-8 flex flex-col border-t border-white/10"
            >
              {ROLE_LENSES.map((lens) => {
                const active = lens.id === activeLens;
                return (
                  <button
                    key={lens.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveLens(lens.id)}
                    className={`tactile-press relative flex items-center justify-between border-b border-white/10 py-3.5 text-left text-sm font-medium transition-colors ${
                      active ? "text-white" : "text-[#9CA3B2] hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${active ? "bg-[#6B96FF]" : "bg-transparent"}`}
                        aria-hidden="true"
                      />
                      <span>{lens.label}</span>
                    </span>
                    {active ? (
                      <motion.span
                        layoutId="active-lens-bar"
                        transition={{ type: "spring", duration: 0.35, bounce: 0 }}
                        className="text-xs font-semibold text-[#6B96FF]"
                      >
                        Active
                      </motion.span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="space-y-8"
              >
                <div className="border-b border-white/10 pb-8">
                  <h3 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
                    {current.headline}
                  </h3>
                  <p className="mt-4 max-w-[65ch] text-base leading-7 text-[#E5E7EE]">
                    <RichText text={current.summary} strongClassName="font-semibold text-white" />
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#9CA3B2]">
                    What I own and ship
                  </h4>
                  <ul className="mt-4 max-w-[68ch] space-y-3.5">
                    {current.whatIOwn.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm leading-7 text-[#E5E7EE] sm:text-base">
                        <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6B96FF]" aria-hidden="true" />
                        <span>
                          <RichText text={point} strongClassName="font-semibold text-white" />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-5 border-t border-white/10 pt-6">
                  <div className="flex flex-wrap gap-2">
                    {current.linkedStudies.map((study) => (
                      <button
                        key={study.id}
                        type="button"
                        onClick={() => handleJumpToStudy(study.id)}
                        className="tactile-press inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#12141A] px-3.5 py-2 text-xs font-semibold text-white hover:border-[#6B96FF] hover:text-[#9AB8FF]"
                      >
                        {study.label}
                        <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {current.toolsUsed.map((tool) => (
                      <span
                        key={tool}
                        className="rounded border border-white/10 bg-[#12141A] px-2.5 py-1 text-xs text-[#9CA3B2]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
