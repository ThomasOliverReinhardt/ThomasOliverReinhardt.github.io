import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import { PROOF_CARDS, PROOF_CATEGORIES, type ProofCard, type ProofCategory } from "../data/portfolio";
import { RichText } from "./RichText";

type ProofAspect = ProofCard["imageAspect"];

interface ProofArchiveSectionProps {
  onOpenLightbox: (src: string, alt: string) => void;
}

function getMediaColSpanClass(aspect: ProofAspect): string {
  if (aspect === "portrait") return "sm:col-span-4 lg:col-span-3";
  if (aspect === "square") return "sm:col-span-4 lg:col-span-4";
  return "sm:col-span-5 lg:col-span-5";
}

function getCopyColSpanClass(aspect: ProofAspect): string {
  if (aspect === "portrait") return "sm:col-span-8 lg:col-span-9";
  if (aspect === "square") return "sm:col-span-8 lg:col-span-8";
  return "sm:col-span-7 lg:col-span-7";
}

function getFrameMaxWidthClass(aspect: ProofAspect, isTenx: boolean): string {
  if (isTenx) return "max-w-[360px] bg-white";
  if (aspect === "portrait") return "max-w-[230px] bg-[#12141A]";
  if (aspect === "square") return "max-w-[320px] bg-[#12141A]";
  return "bg-[#0E1117]";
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
    <section id="proof" className="border-b border-black/10 bg-[#F5F6F8] py-20 text-[#0E1117] sm:py-28">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-10">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-bold leading-[1.03] text-[#0E1117] sm:text-5xl lg:text-[3.5rem]">
              Proof archive
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-[52ch] text-base leading-7 text-[#525866]">
              Each plate is real work: live apps, AI UGC reels, bots, playbooks, audits, and community numbers.
            </p>
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter proof archive"
          className="mt-10 flex flex-wrap gap-2"
        >
          {PROOF_CATEGORIES.map((category) => {
            const active = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(category)}
                className={`tactile-press relative rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
                  active ? "text-white" : "text-[#525866] hover:text-[#0E1117]"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="proof-cat-pill"
                    transition={{ type: "spring", duration: 0.35, bounce: 0 }}
                    className="absolute inset-0 rounded-md border border-[#1644D6] bg-[#1644D6]"
                    aria-hidden="true"
                  />
                ) : (
                  <span
                    className="absolute inset-0 rounded-md border border-black/10 bg-white"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-10 divide-y divide-black/10 border-t border-black/15">
          {visibleCards.map((card) => {
            const isSmallPlayCard = card.id === "proof-tenx-rating";
            const imgObjectClass = isSmallPlayCard
              ? "bg-white object-contain p-2"
              : card.imageAspect === "portrait"
                ? "object-cover object-top"
                : "object-cover";
            const wrapperClass = getFrameMaxWidthClass(card.imageAspect, isSmallPlayCard);
            const aspectRatioValue = isSmallPlayCard ? "4 / 3" : `${card.imageWidth} / ${card.imageHeight}`;

            return (
              <article
                key={card.id}
                className="grid items-start gap-6 py-7 sm:grid-cols-12 sm:gap-8 sm:py-8"
              >
                <div className={getMediaColSpanClass(card.imageAspect)}>
                  {card.videos && card.videos.length > 0 ? (
                    <div className="grid grid-cols-2 gap-3">
                      {card.videos.map((vid) => (
                        <div
                          key={vid.id}
                          className="flex flex-col overflow-hidden rounded-xl border border-black/10 bg-[#0A0B0E]"
                        >
                          <div className="aspect-[9/16] w-full bg-black">
                            <video
                              controls
                              playsInline
                              preload="metadata"
                              poster={vid.poster}
                              aria-label={`${card.title} - ${vid.label}`}
                              className="h-full w-full object-cover"
                            >
                              <source src={vid.src} type="video/mp4" />
                            </video>
                          </div>
                          <div className="bg-[#12141A] px-2.5 py-2 text-[11px] font-medium text-[#E5E7EE]">
                            {vid.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(card.image, card.imageAlt)}
                      style={{ aspectRatio: aspectRatioValue }}
                      className={`media-outline-light group relative block w-full overflow-hidden rounded-xl text-left ${wrapperClass}`}
                      aria-label={`Open full preview: ${card.imageAlt}`}
                    >
                      <img
                        src={card.image}
                        alt={card.imageAlt}
                        width={card.imageWidth}
                        height={card.imageHeight}
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full ${imgObjectClass} transition-transform duration-300 group-hover:scale-[1.03]`}
                      />
                      <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0B0E]/85 text-white transition-colors group-hover:bg-[#1644D6]">
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </button>
                  )}
                </div>

                <div className={`${getCopyColSpanClass(card.imageAspect)} flex flex-col`}>
                  <h3 className="text-xl font-bold leading-snug text-[#0E1117] sm:text-2xl">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#525866]">
                    {card.category} · {card.subtitle}
                  </p>

                  <p className="mt-4 max-w-[65ch] text-sm leading-7 text-[#525866] sm:text-base">
                    <RichText text={card.detail} strongClassName="font-semibold text-[#0E1117]" />
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {card.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="rounded border border-black/10 bg-white px-2.5 py-1 text-xs font-medium text-[#0E1117]"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>

                  {card.links && card.links.length > 0 ? (
                    <div className="mt-5 flex flex-wrap gap-4 border-t border-black/10 pt-4">
                      {card.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1 text-sm font-medium text-[#1644D6] transition-colors hover:text-[#0E1117]"
                        >
                          {link.label}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
