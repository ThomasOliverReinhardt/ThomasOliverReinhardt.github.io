import { useState } from "react";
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
    <div className="bg-[#111315] text-[#F7F5F0]">
      <section aria-labelledby="stack-heading" className="border-b border-[#2A3036] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#34D399]">
              Tools &amp; operating stack
            </p>
            <h2 id="stack-heading" className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Tools I&apos;ve used on real work.
            </h2>
          </div>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TOOL_GROUPS.map((group) => (
              <div key={group.category} className="rounded-lg border border-[#2A3036] bg-[#191D21] p-5">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F07B60]">
                  {group.category}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="text-sm text-[#D1D5DB]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-[#F07B60]">Contact</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
              Need someone who can step into the threads and build the system behind them?
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#A7B0B9] sm:text-base">
              Full EU and APAC coverage, splitting time between Germany and Manila. Open to senior remote
              Community, Reputation, Growth, and Marketing Systems roles.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            <div className="flex flex-col justify-between rounded-lg border border-[#2A3036] bg-[#191D21] p-5">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#34D399]">
                  Direct email
                </span>
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="mt-2.5 flex items-center gap-2 text-lg font-bold text-white hover:text-[#F07B60]"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Email me
                </a>
                <p className="mt-1 break-all font-mono text-xs text-[#A7B0B9]">{SITE_META.email}</p>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-4 inline-flex w-fit items-center gap-1.5 rounded border border-[#343B43] bg-[#111315] px-3 py-1.5 font-mono text-xs text-white transition-colors hover:border-[#F07B60]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy address
                  </>
                )}
              </button>
            </div>

            <a
              href={SITE_META.calendly}
              target="_blank"
              rel="noreferrer noopener"
              className="group flex flex-col justify-between rounded-lg border border-[#2A3036] bg-[#191D21] p-5 transition-colors hover:border-[#F07B60]"
            >
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#34D399]">
                  Calendly
                </span>
                <span className="mt-2.5 block text-lg font-bold text-white group-hover:text-[#F07B60]">
                  Book a 30-minute call
                </span>
                <span className="mt-1 block text-xs text-[#A7B0B9]">EU &amp; APAC time slots available</span>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-white">
                Open scheduler <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <div className="flex flex-col justify-between rounded-lg border border-[#2A3036] bg-[#191D21] p-5">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#34D399]">
                  LinkedIn &amp; GitHub
                </span>
                <a
                  href={SITE_META.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-2.5 block text-lg font-bold text-white hover:text-[#F07B60]"
                >
                  View full profiles
                </a>
                <p className="mt-1 font-mono text-xs text-[#A7B0B9]">
                  linkedin.com/in/thomasoliverreinhardt
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={SITE_META.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 rounded border border-[#343B43] bg-[#111315] px-3 py-1.5 font-mono text-xs text-white transition-colors hover:border-[#F07B60]"
                >
                  LinkedIn <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={SITE_META.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 rounded border border-[#343B43] bg-[#111315] px-3 py-1.5 font-mono text-xs text-white transition-colors hover:border-[#F07B60]"
                >
                  GitHub <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <a
              href={SITE_META.resumeHref}
              className="group flex flex-col justify-between rounded-lg border border-[#2A3036] bg-[#191D21] p-5 transition-colors hover:border-[#F07B60]"
            >
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#34D399]">
                  Resume
                </span>
                <span className="mt-2.5 flex items-center gap-2 text-lg font-bold text-white group-hover:text-[#F07B60]">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Download CV PDF
                </span>
                <span className="mt-1 block text-xs text-[#A7B0B9]">
                  Full role history, metrics, and deliverables
                </span>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-white">
                Open PDF <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#2A3036] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-5 text-xs text-[#8B9299] sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-white">{SITE_META.fullName}</span>
            <span>·</span>
            <span>Built with AI coding agents</span>
          </div>
          <div className="flex flex-wrap items-center gap-5 font-mono">
            <a href={`mailto:${SITE_META.email}`} className="hover:text-white">
              {SITE_META.email}
            </a>
            <a
              href={SITE_META.github}
              target="_blank"
              rel="noreferrer noopener"
              className="hover:text-white"
            >
              GitHub
            </a>
            <a
              href={SITE_META.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="hover:text-white"
            >
              LinkedIn
            </a>
            <span>© 2026 {SITE_META.name}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
