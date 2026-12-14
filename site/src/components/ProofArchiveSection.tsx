import { useMemo, useState } from "react";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import { PROOF_CARDS, PROOF_CATEGORIES, type ProofCategory } from "../data/portfolio";
import { ProofSchematic } from "./SystemsDiagram";

interface ProofArchiveSectionProps {
  onOpenLightbox: (src: string, alt: string) => void;
}

export function ProofArchiveSection({ onOpenLightbox }: ProofArchiveSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProofCategory>("All");

  const visibleCards = useMemo(
    () =>
      PROOF_CARDS.filter(
        (card) => activeCategory === "All" || card.category === activeCategory,
      ),
    [activeCategory],
  );

  return (
    <section id="proof" className="border-b border-[#E2DDD3] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-wider text-[#BE381B]">
              Proof archive · Systems &amp; artifacts
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-[#111315] sm:text-4xl lg:text-5xl">
              Real products, dashboards, playbooks, and receipts.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-6 text-[#4C5258] sm:text-base">
              Each card is real work: live apps, bots, playbooks, audits, and community numbers.
            </p>
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter proof archive"
          className="mt-8 flex flex-wrap gap-2"
        >
          {PROOF_CATEGORIES.map((category) => {
            const active = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(category)}
                className={`rounded border px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
                  active
                    ? "border-[#111315] bg-[#111315] text-white"
                    : "border-[#DCD6CA] bg-[#FAF8F4] text-[#2F3439] hover:border-[#BE381B]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCards.map((card) => {
            const fitClass = card.imageFit === "contain" ? "object-contain p-3" : "object-cover";
            const altText = card.imageAlt ?? card.title;
            return (
              <article
                key={card.id}
                className="flex h-full flex-col overflow-hidden rounded-lg border border-[#E2DDD3] bg-[#FAF8F4] transition-transform hover:-translate-y-0.5"
              >
                <div className="relative h-56 overflow-hidden border-b border-[#E2DDD3] bg-[#191D21]">
                  {card.image ? (
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(card.image!, altText)}
                      className="group relative h-full w-full text-left"
                      aria-label={`Open full preview: ${altText}`}
                    >
                      <img
                        src={card.image}
                        alt={altText}
                        width={card.imageWidth}
                        height={card.imageHeight}
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full ${fitClass} transition-transform duration-300 group-hover:scale-[1.03]`}
                      />
                      <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#111315]/80 text-white transition-colors group-hover:bg-[#BE381B]">
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </button>
                  ) : card.schematic ? (
                    <ProofSchematic kind={card.schematic} />
                  ) : null}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#BE381B]">
                      {card.category}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold leading-snug text-[#111315]">{card.title}</h3>
                  <p className="mt-0.5 font-mono text-[11px] text-[#1C6B52]">{card.subtitle}</p>
                  <p className="mt-3 text-sm leading-6 text-[#4C5258]">{card.detail}</p>

                  <div className="mt-auto pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {card.metrics.map((metric) => (
                        <span
                          key={metric}
                          className="rounded border border-[#E2DDD3] bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-[#111315] tabular-nums"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>

                    {card.links && card.links.length > 0 ? (
                      <div className="mt-4 flex flex-wrap gap-2 border-t border-[#E2DDD3] pt-3">
                        {card.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1 rounded border border-[#1C6B52]/30 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-[#1C6B52] transition-colors hover:border-[#1C6B52] hover:bg-[#1C6B52] hover:text-white"
                          >
                            {link.label}
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
