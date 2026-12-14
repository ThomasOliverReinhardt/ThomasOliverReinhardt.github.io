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
    <section id="proof" className="border-b border-white/10 bg-[#0A0B0E] py-20 text-white sm:py-28">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-10">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-bold leading-[1.03] text-white sm:text-5xl lg:text-[3.5rem]">
              Proof archive
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-[52ch] text-base leading-7 text-[#9CA3B2]">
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
                className={`tactile-press relative rounded-md px-3.5 py-2 text-xs font-medium ${
                  active ? "text-white" : "text-[#9CA3B2] hover:text-white"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="proof-cat-pill"
                    transition={{ type: "spring", duration: 0.35, bounce: 0 }}
                    className="absolute inset-0 rounded-md border border-[#6B96FF]/60 bg-[#1644D6]"
                    aria-hidden="true"
                  />
                ) : (
                  <span
                    className="absolute inset-0 rounded-md border border-white/10 bg-[#12141A]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-10 divide-y divide-white/10 border-t border-white/15">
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
                className="grid items-start gap-6 py-8 sm:grid-cols-12 sm:gap-8 sm:py-10"
              >
                <div className={getMediaColSpanClass(card.imageAspect)}>
                  {card.videoSrc ? (
                    <div
                      style={{ aspectRatio: aspectRatioValue }}
                      className={`media-outline-dark relative w-full overflow-hidden rounded-xl ${wrapperClass}`}
                    >
                      <video
                        controls
                        playsInline
                        preload="metadata"
                        poster={card.videoPoster ?? card.image}
                        aria-label={card.imageAlt}
                        className="h-full w-full object-cover"
                      >
                        <source src={card.videoSrc} type="video/mp4" />
                      </video>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(card.image, card.imageAlt)}
                      style={{ aspectRatio: aspectRatioValue }}
                      className={`media-outline-dark group relative block w-full overflow-hidden rounded-xl text-left ${wrapperClass}`}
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
                  <h3 className="text-xl font-bold leading-snug text-white sm:text-2xl">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#9CA3B2]">
                    {card.category} · {card.subtitle}
                  </p>

                  <p className="mt-4 max-w-[65ch] text-sm leading-7 text-[#D1D5DB] sm:text-base">
                    <RichText text={card.detail} strongClassName="font-semibold text-white" />
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {card.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="rounded border border-white/10 bg-[#12141A] px-2.5 py-1 text-xs font-medium text-[#E5E7EE]"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>

                  {card.links && card.links.length > 0 ? (
                    <div className="mt-5 flex flex-wrap gap-4 border-t border-white/10 pt-4">
                      {card.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1 text-sm font-medium text-[#6B96FF] transition-colors hover:text-white"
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
