import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ORM_TIERS, REPUTATION_SYSTEM, VOICE_STANDARD_EXAMPLE } from "../data/portfolio";
import { RichText } from "./RichText";
import { ProofSchematic } from "./SystemsDiagram";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function ReputationOpsSection() {
  const [voiceMode, setVoiceMode] = useState<"human" | "corporate">("human");

  return (
    <section id="reputation" className="border-b border-black/10 bg-[#F5F6F8] py-20 text-[#0E1117] sm:py-28">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-10">
        {/* Top 12-col sticky editorial spread + redacted S1-S4 governance artifact */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
            <h2 className="text-3xl font-bold leading-[1.03] text-[#0E1117] sm:text-5xl lg:text-[3.5rem]">
              When brand trust is on the line.
            </h2>
            <p className="mt-5 max-w-[50ch] text-base leading-7 text-[#525866]">
              Early-warning monitoring across Reddit, Discord, app reviews, and AI search, paired with S1-S4 escalation rules, plain human replies, and Voice of Customer loops back into Product.
            </p>

            <div className="mt-8 overflow-hidden rounded-xl border border-black/10 bg-[#0A0B0E] text-white">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                <span className="text-xs font-semibold text-white">Escalation matrix</span>
                <span className="font-mono text-[11px] text-[#9CA3B2]">26-page playbook</span>
              </div>
              <div className="divide-y divide-white/10">
                {ORM_TIERS.map((row) => (
                  <div key={row.tier} className="grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-3 px-5 py-3.5">
                    <span className="font-mono text-xs font-semibold text-[#6B96FF] tabular-nums">
                      {row.tier}
                    </span>
                    <div>
                      <div className="text-sm font-medium text-white">{row.scope}</div>
                      <div className="mt-0.5 text-xs text-[#9CA3B2]">{row.owners}</div>
                    </div>
                    <span className="font-mono text-[11px] text-[#D1D5DB] tabular-nums">{row.sla}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-black/10 border-t border-black/15">
              {REPUTATION_SYSTEM.map((pillar) => (
                <article key={pillar.index} className="py-8 first:pt-6">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-medium text-[#1644D6] tabular-nums">
                      {pillar.index}
                    </span>
                    <h3 className="text-2xl font-bold text-[#0E1117]">{pillar.title}</h3>
                  </div>

                  <p className="mt-3 max-w-[62ch] text-base font-medium leading-7 text-[#0E1117]">
                    {pillar.description}
                  </p>

                  <ul className="mt-5 max-w-[68ch] space-y-2.5">
                    {pillar.practices.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-[#525866] sm:text-base">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1644D6]" aria-hidden="true" />
                        <span>
                          <RichText text={item} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Voice Standard Switcher (Motion layoutId toggle) */}
        <div className="mt-16 border-t border-black/15 pt-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h3 className="text-2xl font-bold text-[#0E1117] sm:text-3xl">Response standard</h3>
              <p className="mt-3 max-w-[48ch] text-sm leading-6 text-[#525866] sm:text-base">
                {VOICE_STANDARD_EXAMPLE.scenario}
              </p>

              <div
                role="group"
                aria-label="Compare corporate template reply against plain-spoken response standard"
                className="mt-6 inline-flex rounded-[10px] border border-black/10 bg-white p-1"
              >
                <button
                  type="button"
                  aria-pressed={voiceMode === "human"}
                  onClick={() => setVoiceMode("human")}
                  className={`relative rounded-[6px] px-3.5 py-2 text-xs font-semibold transition-colors ${
                    voiceMode === "human" ? "text-white" : "text-[#525866] hover:text-[#0E1117]"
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
                  aria-pressed={voiceMode === "corporate"}
                  onClick={() => setVoiceMode("corporate")}
                  className={`relative rounded-[6px] px-3.5 py-2 text-xs font-semibold transition-colors ${
                    voiceMode === "corporate" ? "text-white" : "text-[#525866] hover:text-[#0E1117]"
                  }`}
                >
                  {voiceMode === "corporate" ? (
                    <motion.span
                      layoutId="voice-mode-pill"
                      transition={{ type: "spring", duration: 0.35, bounce: 0 }}
                      className="absolute inset-0 rounded-[6px] bg-[#0E1117]"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">{VOICE_STANDARD_EXAMPLE.templateLabel}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                {voiceMode === "human" ? (
                  <motion.div
                    key="human"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                    className="rounded-xl border border-[#0F6A51]/30 bg-white p-6 sm:p-8"
                  >
                    <p className="text-xs font-semibold text-[#0F6A51]">
                      {VOICE_STANDARD_EXAMPLE.humanLabel}
                    </p>
                    <p className="mt-4 text-lg font-medium leading-8 text-[#0E1117]">
                      &ldquo;{VOICE_STANDARD_EXAMPLE.humanCopy}&rdquo;
                    </p>
                    <p className="mt-5 border-t border-black/10 pt-4 text-sm text-[#525866]">
                      {VOICE_STANDARD_EXAMPLE.why}
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="corporate"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                    className="rounded-xl border border-black/10 bg-white p-6 sm:p-8"
                  >
                    <p className="text-xs font-semibold text-[#525866]">
                      {VOICE_STANDARD_EXAMPLE.templateLabel}
                    </p>
                    <p className="mt-4 text-lg leading-8 text-[#525866]">
                      &ldquo;{VOICE_STANDARD_EXAMPLE.templateCopy}&rdquo;
                    </p>
                    <p className="mt-5 border-t border-black/10 pt-4 text-sm text-[#525866]">
                      Vague apology, no timeframe, pushes the user into an unowned inbox.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Reddit Source-Layer Architectural Band */}
        <div className="mt-14 overflow-hidden rounded-2xl border border-black/10 bg-[#0A0B0E] text-white">
          <div className="grid items-stretch lg:grid-cols-12">
            <div className="p-7 sm:p-10 lg:col-span-6">
              <h3 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
                A Reddit citation map for AI search, run with disclosed accounts only.
              </h3>
              <p className="mt-2 text-sm text-[#9CA3B2]">
                Advisory and tooling for a financial services client
              </p>
              <p className="mt-5 max-w-[58ch] text-sm leading-7 text-[#D1D5DB] sm:text-base">
                I built a TypeScript MCP server (
                <code className="rounded bg-[#12141A] px-1.5 py-0.5 font-mono text-xs text-[#6B96FF]">
                  reddit-source-layer
                </code>
                ) mapping which Reddit threads AI engines cite (<strong className="font-semibold text-white">26k+ citations</strong>, <strong className="font-semibold text-white">2,500+ URLs</strong>, <strong className="font-semibold text-white">90+ topics</strong>) and where no official reply exists. Every reply is human-written from a <strong className="font-semibold text-white">disclosed brand account</strong>.
              </p>
            </div>

            <div className="border-t border-white/10 lg:col-span-6 lg:border-l lg:border-t-0">
              <ProofSchematic kind="reddit-mcp" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
