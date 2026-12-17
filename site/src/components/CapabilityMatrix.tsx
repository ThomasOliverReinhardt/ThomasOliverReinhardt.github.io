import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, ChevronDown } from "lucide-react";
import {
  ORM_TIERS,
  REPUTATION_SYSTEM,
  ROLE_LENSES,
  VOICE_STANDARD_EXAMPLE,
  type CaseStudyId,
  type LensId,
} from "../data/portfolio";
import { RichText } from "./RichText";
import { ProofSchematic } from "./SystemsDiagram";

interface CapabilityMatrixProps {
  onSelectStudy: (id: CaseStudyId) => void;
  onNavigateTo: (sectionId: string) => void;
  onLayoutChange?: () => void;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function CapabilityMatrix({ onSelectStudy, onNavigateTo, onLayoutChange }: CapabilityMatrixProps) {
  const [activeLens, setActiveLens] = useState<LensId>("trust");
  const [reputationOpen, setReputationOpen] = useState(true);
  const [voiceMode, setVoiceMode] = useState<"human" | "corporate">("human");
  const prefersReduced = useReducedMotion();
  const current = ROLE_LENSES.find((lens) => lens.id === activeLens) ?? ROLE_LENSES[0];

  function handleJumpTarget(target: { id?: CaseStudyId; anchor?: string }) {
    if (target.id) {
      onSelectStudy(target.id);
      onNavigateTo("work");
    } else if (target.anchor) {
      if (target.anchor === "reputation") {
        setReputationOpen(true);
      }
      onNavigateTo(target.anchor);
    }
  }

  function handleSelectLens(lensId: LensId) {
    setActiveLens(lensId);
    if (lensId === "trust") {
      setReputationOpen(true);
      onLayoutChange?.();
    }
  }

  function handleToggleReputation() {
    setReputationOpen((prev) => !prev);
    onLayoutChange?.();
  }

  return (
    <div>
      {/* 3 Target Mandates (Crisp White Band) */}
      <section id="capabilities" className="border-b border-black/10 bg-white py-20 text-[#0E1117] sm:py-28">
        <div className="mx-auto max-w-[88rem] px-5 sm:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
              <h2 className="text-3xl font-bold leading-[1.03] text-[#0E1117] sm:text-5xl lg:text-[3.35rem]">
                Three mandates where AI makes human judgment more valuable.
              </h2>
              <p className="mt-5 max-w-[50ch] text-base leading-7 text-[#525866]">
                Execution cost is collapsing across digital work. What compounds over the next three years is
                accountability under scrutiny, trusted human distribution, and measurement integrity across teams.
              </p>

              <div
                role="group"
                aria-label="Filter capabilities by target mandate"
                className="mt-8 flex flex-col border-t border-black/15"
              >
                {ROLE_LENSES.map((lens) => {
                  const active = lens.id === activeLens;
                  return (
                    <button
                      key={lens.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleSelectLens(lens.id)}
                      className={`tactile-press relative flex items-center justify-between gap-4 border-b border-black/10 py-4 text-left transition-colors ${
                        active ? "text-[#0E1117]" : "text-[#525866] hover:text-[#0E1117]"
                      }`}
                    >
                      <span className="flex items-start gap-3">
                        <span
                          className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                            active ? "bg-[#1644D6]" : "bg-transparent"
                          }`}
                          aria-hidden="true"
                        />
                        <span>
                          <span className="block text-[15px] font-semibold leading-snug">{lens.label}</span>
                          <span className="mt-0.5 block text-xs text-[#525866]">{lens.subtitle}</span>
                        </span>
                      </span>
                      {active ? (
                        <motion.span
                          layoutId="active-lens-bar"
                          transition={{ type: "spring", duration: 0.35, bounce: 0 }}
                          className="shrink-0 text-xs font-semibold text-[#1644D6]"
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
                  <div className="border-b border-black/10 pb-7">
                    <p className="font-mono text-xs font-medium text-[#1644D6]">{current.kicker}</p>
                    <h3 className="mt-2 text-2xl font-bold leading-snug text-[#0E1117] sm:text-3xl">
                      {current.headline}
                    </h3>
                    <p className="mt-4 max-w-[65ch] text-base leading-7 text-[#525866]">
                      <RichText text={current.summary} strongClassName="font-semibold text-[#0E1117]" />
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#525866]">
                      What I own and deliver
                    </h4>
                    <ul className="mt-4 max-w-[68ch] space-y-3.5">
                      {current.whatIOwn.map((point) => (
                        <li key={point} className="flex items-start gap-3 text-sm leading-7 text-[#525866] sm:text-base">
                          <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1644D6]" aria-hidden="true" />
                          <span>
                            <RichText text={point} strongClassName="font-semibold text-[#0E1117]" />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-5 border-t border-black/10 pt-6">
                    <div className="flex flex-wrap gap-2">
                      {current.linkedStudies.map((target) => (
                        <button
                          key={target.label}
                          type="button"
                          onClick={() => handleJumpTarget(target)}
                          className="tactile-press inline-flex items-center gap-1.5 rounded-md border border-black/15 bg-[#F5F6F8] px-3.5 py-2 text-xs font-semibold text-[#0E1117] hover:border-[#1644D6] hover:text-[#1644D6]"
                        >
                          {target.label}
                          <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {current.toolsUsed.map((tool) => (
                        <span
                          key={tool}
                          className="rounded border border-black/10 bg-white px-2.5 py-1 text-xs text-[#525866]"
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

      {/* Signature Proof: Reputation & Governance Playbook (Obsidian Band, Open by Default) */}
      <section id="reputation" className="border-b border-white/10 bg-[#0A0B0E] py-20 text-white sm:py-28">
        <div className="mx-auto max-w-[88rem] px-5 sm:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-bold leading-[1.03] text-white sm:text-5xl lg:text-[3.35rem]">
                When brand trust is on the line.
              </h2>
              <p className="mt-4 max-w-[68ch] text-base leading-7 text-[#9CA3B2]">
                26-page S1-S4 escalation matrix, plain-spoken response standard, and the{" "}
                <code className="whitespace-nowrap font-mono text-xs text-[#6B96FF]">reddit-source-layer</code> citation
                MCP, open for direct inspection.
              </p>
            </div>

            <button
              type="button"
              aria-expanded={reputationOpen}
              aria-controls="reputation-playbook-panel"
              onClick={handleToggleReputation}
              className="tactile-press inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-white/20 bg-[#12141A] px-4 py-2.5 text-xs font-semibold text-white hover:border-[#6B96FF] hover:text-[#9AB8FF]"
            >
              <span>{reputationOpen ? "Collapse playbook" : "Expand playbook"}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${reputationOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
          </div>

          <div
            id="reputation-playbook-panel"
            aria-hidden={!reputationOpen}
            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
              reputationOpen
                ? "mt-10 grid-rows-[1fr] opacity-100"
                : "pointer-events-none grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <div className="space-y-6">
                {/* S1-S4 Matrix + 4 Reputation Pillars */}
                <div className="grid gap-6 lg:grid-cols-12">
                  <div className="overflow-hidden rounded-xl border border-white/10 bg-[#12141A] lg:col-span-5">
                    <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                      <span className="text-xs font-semibold text-white">Escalation matrix</span>
                      <span className="font-mono text-xs text-[#9CA3B2]">26-page playbook</span>
                    </div>
                    <div className="divide-y divide-white/10">
                      {ORM_TIERS.map((row) => (
                        <div
                          key={row.tier}
                          className="grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-3 px-5 py-3"
                        >
                          <span className="font-mono text-xs font-semibold text-[#6B96FF] tabular-nums">
                            {row.tier}
                          </span>
                          <div>
                            <div className="text-sm font-medium text-white">{row.scope}</div>
                            <div className="mt-0.5 text-xs text-[#9CA3B2]">{row.owners}</div>
                          </div>
                          <span className="font-mono text-xs text-[#D1D5DB] tabular-nums">{row.sla}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                    {REPUTATION_SYSTEM.map((pillar) => (
                      <article key={pillar.index} className="rounded-xl border border-white/10 bg-[#12141A] p-4 sm:p-5">
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-mono text-xs font-medium text-[#6B96FF] tabular-nums">
                            {pillar.index}
                          </span>
                          <h3 className="text-base font-bold text-white">{pillar.title}</h3>
                        </div>
                        <p className="mt-2 text-[13px] leading-6 text-[#9CA3B2]">{pillar.description}</p>
                      </article>
                    ))}
                  </div>
                </div>

                {/* Interactive Response Standard Comparison */}
                <div className="rounded-xl border border-white/10 bg-[#12141A] p-6 sm:p-7">
                  <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
                    <div className="lg:col-span-5">
                      <h3 className="text-xl font-bold text-white">Response standard</h3>
                      <p className="mt-2 max-w-[46ch] text-sm leading-6 text-[#9CA3B2]">
                        {VOICE_STANDARD_EXAMPLE.scenario}
                      </p>

                      <div
                        role="group"
                        aria-label="Compare corporate template reply against plain-spoken response standard"
                        className="mt-5 inline-flex rounded-[10px] border border-white/10 bg-[#0A0B0E] p-1"
                      >
                        <button
                          type="button"
                          tabIndex={reputationOpen ? 0 : -1}
                          aria-pressed={voiceMode === "human"}
                          onClick={() => setVoiceMode("human")}
                          className={`relative rounded-[6px] px-3 py-2 text-xs font-semibold transition-colors ${
                            voiceMode === "human" ? "text-white" : "text-[#9CA3B2] hover:text-white"
                          }`}
                        >
                          {voiceMode === "human" ? (
                            <motion.span
                              layoutId="voice-mode-pill"
                              transition={{ type: "spring", duration: 0.35, bounce: 0 }}
                              className="absolute inset-0 rounded-[6px] bg-[#0F6A51]"
                              aria-hidden="true"
                            />
                          ) : null}
                          <span className="relative z-10">{VOICE_STANDARD_EXAMPLE.humanLabel}</span>
                        </button>
                        <button
                          type="button"
                          tabIndex={reputationOpen ? 0 : -1}
                          aria-pressed={voiceMode === "corporate"}
                          onClick={() => setVoiceMode("corporate")}
                          className={`relative rounded-[6px] px-3 py-2 text-xs font-semibold transition-colors ${
                            voiceMode === "corporate" ? "text-white" : "text-[#9CA3B2] hover:text-white"
                          }`}
                        >
                          {voiceMode === "corporate" ? (
                            <motion.span
                              layoutId="voice-mode-pill"
                              transition={{ type: "spring", duration: 0.35, bounce: 0 }}
                              className="absolute inset-0 rounded-[6px] bg-[#282E3D]"
                              aria-hidden="true"
                            />
                          ) : null}
                          <span className="relative z-10">{VOICE_STANDARD_EXAMPLE.templateLabel}</span>
                        </button>
                      </div>
                    </div>

                    <div className="lg:col-span-7">
                      {voiceMode === "human" ? (
                        <div className="rounded-xl border border-[#34D399]/30 bg-[#0A0B0E] p-5 sm:p-6">
                          <p className="text-xs font-semibold text-[#34D399]">
                            {VOICE_STANDARD_EXAMPLE.humanLabel}
                          </p>
                          <p className="mt-3 text-base font-medium leading-7 text-white">
                            &ldquo;{VOICE_STANDARD_EXAMPLE.humanCopy}&rdquo;
                          </p>
                          <p className="mt-4 border-t border-white/10 pt-3 text-xs leading-5 text-[#9CA3B2]">
                            {VOICE_STANDARD_EXAMPLE.why}
                          </p>
                        </div>
                      ) : (
                        <div className="rounded-xl border border-white/10 bg-[#0A0B0E] p-5 sm:p-6">
                          <p className="text-xs font-semibold text-[#9CA3B2]">
                            {VOICE_STANDARD_EXAMPLE.templateLabel}
                          </p>
                          <p className="mt-3 text-base leading-7 text-[#9CA3B2]">
                            &ldquo;{VOICE_STANDARD_EXAMPLE.templateCopy}&rdquo;
                          </p>
                          <p className="mt-4 border-t border-white/10 pt-3 text-xs leading-5 text-[#9CA3B2]">
                            Vague apology, no timeframe, pushes the user into an unowned inbox.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Reddit Source-Layer Citation MCP */}
                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#12141A]">
                  <div className="grid items-stretch lg:grid-cols-12">
                    <div className="p-6 sm:p-7 lg:col-span-6">
                      <h3 className="text-xl font-bold leading-snug text-white sm:text-2xl">
                        A Reddit citation map for AI search, run with disclosed accounts only.
                      </h3>
                      <p className="mt-1.5 text-xs text-[#9CA3B2]">
                        Advisory and tooling for a financial services client
                      </p>
                      <p className="mt-4 max-w-[58ch] text-sm leading-6 text-[#D1D5DB]">
                        Built a TypeScript MCP server (
                        <code className="rounded bg-[#0A0B0E] px-1.5 py-0.5 font-mono text-xs text-[#6B96FF]">
                          reddit-source-layer
                        </code>
                        ) mapping which Reddit threads AI engines cite (
                        <strong className="font-semibold text-white">26k+ citations</strong>,{" "}
                        <strong className="font-semibold text-white">2,500+ URLs</strong>,{" "}
                        <strong className="font-semibold text-white">90+ topics</strong>) and where no official reply
                        exists. Every reply is human-written from a{" "}
                        <strong className="font-semibold text-white">disclosed brand account</strong>.
                      </p>
                    </div>

                    <div className="border-t border-white/10 lg:col-span-6 lg:border-l lg:border-t-0">
                      <ProofSchematic kind="reddit-mcp" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
