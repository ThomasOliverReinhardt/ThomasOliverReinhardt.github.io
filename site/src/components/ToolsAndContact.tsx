import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, FileText, Mail } from "lucide-react";
import { SITE_META, TOOL_GROUPS } from "../data/portfolio";

export function ToolsAndContact() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div>
      {/* Operating Stack Typography Index (Ice band) */}
      <section aria-labelledby="stack-heading" className="border-b border-black/10 bg-[#F5F6F8] py-20 text-[#0E1117] sm:py-24">
        <div className="mx-auto max-w-[88rem] px-5 sm:px-10">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2
                id="stack-heading"
                className="text-3xl font-bold leading-[1.03] text-[#0E1117] sm:text-5xl lg:text-[3.5rem]"
              >
                Systems &amp; tools used on real work.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-[52ch] text-base leading-7 text-[#525866]">
                Four pillars spanning trust governance, human distribution networks, measurement integrity, and
                compliance-gated AI workflows.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-8 border-t border-black/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {TOOL_GROUPS.map((group) => (
              <div key={group.category}>
                <h3 className="text-sm font-semibold text-[#0E1117]">
                  {group.category}
                </h3>
                <ul className="mt-4 divide-y divide-black/10 border-t border-black/10">
                  {group.items.map((item) => (
                    <li key={item} className="py-2.5 text-sm text-[#525866]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Monumental Obsidian Closing Masthead */}
      <section id="contact" className="bg-[#0A0B0E] py-20 text-white sm:py-28">
        <div className="mx-auto max-w-[88rem] px-5 sm:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="font-editorial text-6xl leading-[0.95] text-white sm:text-8xl">
                Let’s talk.
              </h2>
              <p className="mt-6 max-w-[56ch] text-base leading-7 text-[#9CA3B2] sm:text-lg">
                Looking for a senior lead across{" "}
                <strong className="font-semibold text-white">Trust &amp; Reputation</strong>,{" "}
                <strong className="font-semibold text-white">Partner &amp; Creator Growth</strong>, or{" "}
                <strong className="font-semibold text-white">Cross-Functional Growth &amp; AI Ops</strong>? German
                national with live EU and APAC coverage from Germany and Manila.
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-end">
              <a
                href={SITE_META.calendly}
                target="_blank"
                rel="noreferrer noopener"
                className="tactile-press inline-flex items-center gap-2 rounded-md bg-[#1644D6] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#1E52F0]"
              >
                Book a 30-minute call
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <span className="text-xs text-[#9CA3B2]">
                EU &amp; APAC time slots · {SITE_META.languages} · German National
              </span>
            </div>
          </div>

          <div className="mt-14 grid divide-y divide-white/10 border-y border-white/10 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            <div className="flex flex-col justify-end py-6 lg:col-span-5 lg:pr-8">
              <a
                href={`mailto:${SITE_META.email}`}
                className="flex items-center gap-2 break-all text-lg font-semibold text-white transition-colors hover:text-[#6B96FF] sm:text-xl"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                {SITE_META.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="tactile-press mt-4 inline-flex w-fit items-center gap-2 rounded-md border border-white/15 bg-[#12141A] px-3.5 py-2 text-xs font-medium text-white hover:border-[#6B96FF]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.7 }}
                      transition={{ duration: 0.18 }}
                      className="inline-flex items-center gap-1.5 text-[#34D399]"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Copied
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.7 }}
                      transition={{ duration: 0.18 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy address
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>

            <a
              href={SITE_META.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="group flex items-end py-6 lg:col-span-2 lg:px-6"
            >
              <span className="inline-flex items-center gap-1.5 text-base font-semibold text-white transition-colors group-hover:text-[#6B96FF]">
                LinkedIn <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>

            <a
              href={SITE_META.github}
              target="_blank"
              rel="noreferrer noopener"
              className="group flex items-end py-6 lg:col-span-2 lg:px-6"
            >
              <span className="inline-flex items-center gap-1.5 text-base font-semibold text-white transition-colors group-hover:text-[#6B96FF]">
                GitHub <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>

            <a
              href={SITE_META.resumeHref}
              className="group flex items-end py-6 lg:col-span-3 lg:pl-6"
            >
              <span className="inline-flex items-center gap-2 text-base font-semibold text-white transition-colors group-hover:text-[#6B96FF]">
                <FileText className="h-4 w-4" aria-hidden="true" />
                Download CV PDF
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          </div>

          <footer className="mt-10 flex flex-col items-start justify-between gap-4 text-xs text-[#9CA3B2] sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <span className="font-semibold text-white">{SITE_META.fullName}</span>
              <span aria-hidden="true">·</span>
              <span>Germany &amp; Manila</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="w-full sm:w-auto">German National</span>
            </div>
            <span>© 2026 {SITE_META.fullName}</span>
          </footer>
        </div>
      </section>
    </div>
  );
}
