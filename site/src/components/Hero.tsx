import { ArrowDownRight, ArrowUpRight, FileText, MapPin } from "lucide-react";
import { HEADLINE_METRICS, HERO_CONTENT, SITE_META, type CaseStudyId } from "../data/portfolio";

interface HeroProps {
  onSelectStudy: (id: CaseStudyId) => void;
}

export function Hero({ onSelectStudy }: HeroProps) {
  function handleJumpToStudy(id: CaseStudyId) {
    onSelectStudy(id);
    const el = document.getElementById("work");
    if (el) {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    }
  }

  return (
    <section id="top" className="border-b border-[#E2DDD3] bg-[#F7F5F0]">
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-14">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D8D1C4] bg-white px-3 py-1">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#BE381B]" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium tracking-wider text-[#4C5258]">
                {HERO_CONTENT.eyebrow}
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-[1.03] text-[#111315] sm:text-5xl lg:text-[3.5rem]">
              {HERO_CONTENT.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-[#373D43] sm:text-lg sm:leading-8">
              {HERO_CONTENT.subhead}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded bg-[#BE381B] px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#9F2F16]"
              >
                Explore case studies
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#capabilities"
                className="inline-flex items-center gap-2 rounded border border-[#111315] bg-white px-5 py-3 text-sm font-semibold text-[#111315] transition-all hover:-translate-y-0.5 hover:bg-[#111315] hover:text-white"
              >
                See capability matrix
              </a>
              <a
                href={SITE_META.resumeHref}
                className="inline-flex items-center gap-2 rounded border border-[#D4CEC2] bg-transparent px-4 py-3 text-sm font-semibold text-[#111315] transition-colors hover:border-[#111315] hover:bg-white"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Download CV
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[#4C5258]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#1C6B52]" aria-hidden="true" />
                {HERO_CONTENT.availability}
              </span>
              <span>{SITE_META.languages}</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-[#DCD6CA] bg-white">
              <div className="grid grid-cols-[120px_1fr] items-center gap-4 border-b border-[#E2DDD3] p-4 sm:grid-cols-[136px_1fr] sm:p-5">
                <div className="aspect-[5/6] overflow-hidden rounded border border-[#E2DDD3] bg-[#EFECE5]">
                  <img
                    src="./images/linkedin.jpeg"
                    alt="Portrait of Thomas Oliver Reinhardt"
                    width={1120}
                    height={928}
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#1C6B52]">
                    Active scope · 2026
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-[#111315]">
                    {SITE_META.fullName}
                  </p>
                  <p className="mt-1.5 text-xs leading-5 text-[#4C5258]">
                    Community Engagement Lead at M4Markets. I also build my own tools and apps with AI coding agents.
                  </p>
                  <a
                    href={SITE_META.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-3 inline-flex items-center gap-1 font-mono text-xs font-medium text-[#111315] underline decoration-[#BE381B] underline-offset-4 hover:text-[#BE381B]"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="bg-[#FAF8F4] p-4 sm:p-5">
                <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#4C5258]">
                  Flagship &amp; active builds
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {HERO_CONTENT.snapshotIndex.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleJumpToStudy(item.id)}
                      className="group flex items-center justify-between rounded border border-[#E2DDD3] bg-white px-3 py-2 text-left transition-all hover:-translate-y-0.5 hover:border-[#BE381B]"
                    >
                      <div>
                        <span className="block text-xs font-semibold text-[#111315] group-hover:text-[#BE381B]">
                          {item.label}
                        </span>
                        <span className="block font-mono text-[10px] text-[#5C636A]">
                          {item.tag}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-[#6D757E] transition-colors group-hover:text-[#BE381B]"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-[#DCD6CA] bg-[#DCD6CA] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {HEADLINE_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col justify-between bg-white p-5">
              <div>
                <div className="font-display text-2xl font-bold tracking-tight text-[#111315] tabular-nums sm:text-3xl">
                  {metric.value}
                </div>
                <div className="mt-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#BE381B]">
                  {metric.label}
                </div>
              </div>
              <p className="mt-3 text-xs leading-5 text-[#4C5258]">{metric.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
