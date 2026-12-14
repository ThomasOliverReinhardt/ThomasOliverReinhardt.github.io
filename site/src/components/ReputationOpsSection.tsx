import { ShieldCheck } from "lucide-react";
import { REPUTATION_SYSTEM, VOICE_STANDARD_EXAMPLE } from "../data/portfolio";
import { ProofSchematic } from "./SystemsDiagram";

export function ReputationOpsSection() {
  return (
    <section id="reputation" className="border-b border-[#E2DDD3] bg-[#EFECE5] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-wider text-[#BE381B]">
              Reputation, crisis &amp; Voice of Customer
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-[#111315] sm:text-4xl lg:text-5xl">
              How I run community presence when brand trust is on the line.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-6 text-[#4C5258] sm:text-base sm:leading-7">
              Early-warning monitoring across Reddit, Discord, app reviews, and AI search, paired with S1-S4
              escalation playbooks, direct replies, and closed loops back into Product.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {REPUTATION_SYSTEM.map((pillar) => (
            <article
              key={pillar.index}
              className="flex flex-col rounded-lg border border-[#DCD6CA] bg-white p-6 transition-transform hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#BE381B]">{pillar.index}</span>
                <span className="font-mono text-[10px] text-[#5C636A]">
                  Stage {pillar.index}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-bold text-[#111315]">{pillar.title}</h3>
              <p className="mt-1.5 font-mono text-[11px] text-[#1C6B52]">{pillar.tag}</p>
              <p className="mt-3 text-sm leading-6 text-[#4C5258]">{pillar.description}</p>
              <ul className="mt-5 space-y-2.5 border-t border-[#ECE7DD] pt-4">
                {pillar.practices.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs leading-5 text-[#2F3439]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1C6B52]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-lg border border-[#DCD6CA] bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E2DDD3] pb-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#BE381B]">
                {VOICE_STANDARD_EXAMPLE.eyebrow}
              </p>
              <p className="mt-1 text-sm text-[#4C5258]">{VOICE_STANDARD_EXAMPLE.scenario}</p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            <div className="rounded-lg border border-[#E2DDD3] bg-[#FAF8F4] p-5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5C636A]">
                {VOICE_STANDARD_EXAMPLE.templateLabel}
              </span>
              <p className="mt-2.5 text-sm leading-6 text-[#4C5258]">
                "{VOICE_STANDARD_EXAMPLE.templateCopy}"
              </p>
            </div>
            <div className="rounded-lg border border-[#1C6B52]/40 bg-[#F3FAF7] p-5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1C6B52]">
                {VOICE_STANDARD_EXAMPLE.humanLabel}
              </span>
              <p className="mt-2.5 text-sm font-medium leading-6 text-[#111315]">
                "{VOICE_STANDARD_EXAMPLE.humanCopy}"
              </p>
              <p className="mt-3 border-t border-[#1C6B52]/20 pt-2.5 font-mono text-[11px] text-[#1C6B52]">
                {VOICE_STANDARD_EXAMPLE.why}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-lg border border-[#2A3036] bg-[#111315] text-[#F7F5F0]">
          <div className="grid items-stretch gap-6 lg:grid-cols-12">
            <div className="p-6 sm:p-8 lg:col-span-6">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#34D399]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Advisory &amp; tooling · Reddit AI source-layer
              </div>
              <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                A Reddit citation map for AI search, run with disclosed accounts only.
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#C4CCD4]">
                For a financial services client, I built a TypeScript MCP server
                (<code className="rounded bg-[#1E2329] px-1.5 py-0.5 font-mono text-xs text-[#F2A18E]">reddit-source-layer</code>)
                that shows which Reddit threads AI engines cite (26k+ citations, 2,500+ URLs, 90+ topics) and where
                the brand has no official answer. Every reply goes through a person and comes from a disclosed brand account.
              </p>
              <div className="mt-5 flex flex-wrap gap-2 font-mono text-[11px]">
                <span className="rounded border border-[#2A3036] bg-[#191D21] px-2.5 py-1 text-white">
                  26k+ AI citations audited
                </span>
                <span className="rounded border border-[#2A3036] bg-[#191D21] px-2.5 py-1 text-white">
                  90+ topic clusters
                </span>
                <span className="rounded border border-[#1C6B52] bg-[#13221D] px-2.5 py-1 text-[#6EE7B7]">
                  Disclosed accounts only
                </span>
              </div>
            </div>
            <div className="h-full border-t border-[#2A3036] lg:col-span-6 lg:border-l lg:border-t-0">
              <ProofSchematic kind="reddit-mcp" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
