import { useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowUpRight, Maximize2, Play } from "lucide-react";
import { CASE_STUDIES, type CaseStudyId } from "../data/portfolio";
import { RichText } from "./RichText";

interface CaseStudiesSectionProps {
  activeId: CaseStudyId;
  onSelect: (id: CaseStudyId) => void;
  onOpenLightbox: (src: string, alt: string) => void;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function CaseStudiesSection({ activeId, onSelect, onOpenLightbox }: CaseStudiesSectionProps) {
  const [hoveredId, setHoveredId] = useState<CaseStudyId | null>(null);
  const [playingTrailer, setPlayingTrailer] = useState(false);
  const prefersReduced = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 220, damping: 28 });
  const smoothY = useSpring(pointerY, { stiffness: 220, damping: 28 });

  const study = CASE_STUDIES.find((item) => item.id === activeId) ?? CASE_STUDIES[0];
  const hoveredStudy = hoveredId ? CASE_STUDIES.find((item) => item.id === hoveredId) ?? null : null;

  const primaryFitClass =
    study.primaryFit === "contain" ? "bg-[#0A0B0E] object-contain p-4" : "object-cover";
  const secondaryFitClass =
    study.id === "mimo"
      ? "bg-white object-contain p-4"
      : study.secondaryFit === "contain"
        ? "bg-[#12141A] object-contain p-3"
        : "object-cover object-top";

  function handleLedgerMove(e: MouseEvent<HTMLDivElement>) {
    if (prefersReduced) return;
    pointerX.set(e.clientX + 24);
    pointerY.set(e.clientY - 72);
  }

  function handleSelectStudy(id: CaseStudyId) {
    setPlayingTrailer(false);
    onSelect(id);
  }

  return (
    <section id="work" className="border-b border-black/10 bg-white py-20 text-[#0E1117] sm:py-28">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-10">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-bold leading-[1.03] text-[#0E1117] sm:text-5xl lg:text-[3.5rem]">
              Selected work
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-[52ch] text-base leading-7 text-[#525866]">
              Ordered by leadership leverage: regulated trust and attribution first, human distribution networks next,
              and solo measurement labs as proof of execution.
            </p>
          </div>
        </div>

        {/* Editorial Work Ledger with cursor-tracked hover preview */}
        <div
          role="group"
          aria-label="Case study selector"
          onMouseMove={handleLedgerMove}
          onMouseLeave={() => setHoveredId(null)}
          className="relative mt-12 border-t border-black/15"
        >
          {CASE_STUDIES.map((item) => {
            const active = item.id === activeId;
            const dimmed = hoveredId !== null && hoveredId !== item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelectStudy(item.id)}
                onMouseEnter={() => setHoveredId(item.id)}
                className={`tactile-press group grid w-full grid-cols-12 items-baseline gap-3 border-b border-black/10 px-2 py-4 text-left transition-opacity sm:px-3 sm:py-5 ${
                  active ? "bg-[#F5F6F8]" : "hover:bg-[#F5F6F8]/60"
                } ${dimmed ? "opacity-65" : "opacity-100"}`}
              >
                <span
                  className={`col-span-12 text-lg font-semibold sm:col-span-5 sm:text-xl ${
                    active ? "text-[#1644D6]" : "text-[#0E1117] group-hover:text-[#1644D6]"
                  }`}
                >
                  {item.name}
                </span>
                <span className="col-span-12 text-sm text-[#525866] sm:col-span-4">
                  {item.shortScope}
                </span>
                <span className="col-span-9 font-mono text-xs text-[#0E1117] tabular-nums sm:col-span-2 sm:text-right">
                  {item.period}
                </span>
                <span className="col-span-3 flex items-center justify-end gap-1 text-xs font-medium text-[#1644D6] sm:col-span-1">
                  {active ? (
                    "Active"
                  ) : (
                    <ArrowUpRight
                      className="h-4 w-4 opacity-50 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  )}
                </span>
              </button>
            );
          })}

          {hoveredStudy && !prefersReduced ? (
            <motion.div
              aria-hidden="true"
              style={{ left: smoothX, top: smoothY }}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
              className="pointer-events-none fixed z-30 hidden w-64 overflow-hidden rounded-xl bg-[#0A0B0E] shadow-2xl lg:block"
            >
              <img
                src={hoveredStudy.primaryImage}
                alt=""
                width={hoveredStudy.primaryWidth}
                height={hoveredStudy.primaryHeight}
                className={`h-40 w-full ${hoveredStudy.primaryFit === "contain" ? "object-contain p-2" : "object-cover"}`}
              />
              <div className="bg-[#12141A] px-3 py-2 font-mono text-[11px] text-[#E5E7EE] tabular-nums">
                {hoveredStudy.ledgerOutcome}
              </div>
            </motion.div>
          ) : null}
        </div>

        {/* Full-bleed Editorial Mandate Spread */}
        <AnimatePresence mode="wait">
          <motion.article
            key={study.id}
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="mt-14"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-black/10 pb-6">
              <div>
                <h3 className="text-3xl font-bold text-[#0E1117] sm:text-4xl">{study.name}</h3>
                <p className="mt-1.5 text-sm font-medium text-[#525866] sm:text-base">{study.subtitle}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-[#525866] tabular-nums">{study.period}</span>
                <span className="rounded-md border border-black/10 bg-[#F5F6F8] px-3 py-1 text-xs font-medium text-[#0E1117]">
                  {study.statusTag}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 border-b border-black/10 py-5 lg:grid-cols-4">
              {study.stats.map((stat) => (
                <div key={stat} className="text-xs font-medium text-[#525866] sm:text-sm">
                  <RichText text={stat} />
                </div>
              ))}
            </div>

            {/* Visual Showcase */}
            <div className="my-8 grid gap-6 lg:grid-cols-12">
              {study.sideOutcomes ? (
                <>
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(study.primaryImage, study.primaryAlt)}
                    className="tactile-press media-outline-light group relative flex flex-col overflow-hidden rounded-xl bg-[#0A0B0E] text-left lg:col-span-8"
                    aria-label={`Open full preview: ${study.primaryAlt}`}
                  >
                    <img
                      src={study.primaryImage}
                      alt={study.primaryAlt}
                      width={study.primaryWidth}
                      height={study.primaryHeight}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/9] w-full bg-[#0A0B0E] object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    {study.primaryCaption ? (
                      <div className="flex w-full items-center justify-between border-t border-white/10 bg-[#12141A] px-4 py-2.5 text-xs text-[#9CA3B2]">
                        <span>{study.primaryCaption}</span>
                        <Maximize2 className="h-3.5 w-3.5 shrink-0 text-white/80" aria-hidden="true" />
                      </div>
                    ) : null}
                  </button>
                  <div className="flex h-full flex-col justify-between rounded-xl border border-black/10 bg-[#0A0B0E] p-6 text-white lg:col-span-4">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#9CA3B2]">
                        Key outcomes
                      </h4>
                      <ul className="mt-4 space-y-3">
                        {study.sideOutcomes.map((outcome) => (
                          <li key={outcome} className="flex items-start gap-2.5 text-sm leading-6 text-[#D1D5DB]">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#34D399]" aria-hidden="true" />
                            <span>
                              <RichText text={outcome} strongClassName="font-semibold text-white" />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="font-editorial mt-6 border-t border-white/10 pt-4 text-xl leading-snug text-white">
                      {study.lesson}
                    </p>
                  </div>
                </>
              ) : study.youtubeTrailer ? (
                <button
                  type="button"
                  onClick={() => onOpenLightbox(study.primaryImage, study.primaryAlt)}
                  className="tactile-press media-outline-light group relative flex flex-col overflow-hidden rounded-xl bg-[#0E1117] text-left lg:col-span-12"
                  aria-label={`Open full preview: ${study.primaryAlt}`}
                >
                  <img
                    src={study.primaryImage}
                    alt={study.primaryAlt}
                    width={study.primaryWidth}
                    height={study.primaryHeight}
                    loading="lazy"
                    decoding="async"
                    className="w-full object-cover transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                  {study.primaryCaption ? (
                    <div className="flex w-full items-center justify-between border-t border-white/10 bg-[#12141A] px-4 py-2.5 text-xs text-[#9CA3B2]">
                      <span>{study.primaryCaption}</span>
                      <Maximize2 className="h-3.5 w-3.5 shrink-0 text-white/80" aria-hidden="true" />
                    </div>
                  ) : null}
                </button>
              ) : study.secondaryImage ? (
                <>
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(study.primaryImage, study.primaryAlt)}
                    className={`tactile-press media-outline-light group relative overflow-hidden rounded-xl ${
                      study.id === "covesight" ? "bg-[#0E1117] lg:col-span-7" : "bg-[#F5F6F8] lg:col-span-7"
                    } text-left`}
                    aria-label={`Open full preview: ${study.primaryAlt}`}
                  >
                    <img
                      src={study.primaryImage}
                      alt={study.primaryAlt}
                      width={study.primaryWidth}
                      height={study.primaryHeight}
                      loading="lazy"
                      decoding="async"
                      className={`w-full ${
                        study.id === "covesight"
                          ? "bg-[#0E1117] object-contain sm:h-[385px]"
                          : `${primaryFitClass} h-72 sm:h-80`
                      } transition-transform duration-300 group-hover:scale-[1.02]`}
                    />
                    <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0B0E]/85 text-white">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox(study.secondaryImage!, study.secondaryAlt ?? `${study.name} proof`)
                    }
                    className={`tactile-press media-outline-light group relative overflow-hidden rounded-xl text-left ${
                      study.id === "mimo"
                        ? "bg-white lg:col-span-5"
                        : study.id === "covesight"
                          ? "bg-[#0E1117] lg:col-span-5"
                          : "bg-[#12141A] lg:col-span-5"
                    }`}
                    aria-label={`Open full preview: ${study.secondaryAlt ?? `${study.name} proof`}`}
                  >
                    <img
                      src={study.secondaryImage}
                      alt={study.secondaryAlt ?? `${study.name} secondary proof`}
                      width={study.secondaryWidth}
                      height={study.secondaryHeight}
                      loading="lazy"
                      decoding="async"
                      className={`w-full ${
                        study.id === "covesight"
                          ? "bg-[#0E1117] object-contain sm:h-[385px]"
                          : `${secondaryFitClass} h-72 sm:h-80`
                      } transition-transform duration-300 group-hover:scale-[1.02]`}
                    />
                    <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0B0E]/85 text-white">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenLightbox(study.primaryImage, study.primaryAlt)}
                  className="tactile-press media-outline-light group relative overflow-hidden rounded-xl bg-[#F5F6F8] text-left lg:col-span-12"
                  aria-label={`Open full preview: ${study.primaryAlt}`}
                >
                  <img
                    src={study.primaryImage}
                    alt={study.primaryAlt}
                    width={study.primaryWidth}
                    height={study.primaryHeight}
                    loading="lazy"
                    decoding="async"
                    className={`h-80 w-full ${primaryFitClass} transition-transform duration-300 group-hover:scale-[1.02]`}
                  />
                  <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0B0E]/85 text-white">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
              )}
            </div>

            {/* Scannable Mandate Body */}
            {study.tracks && study.tracks.length > 0 ? (
              <div className="space-y-6">
                <div className="grid gap-5 border-t border-black/10 pt-8 lg:grid-cols-12">
                  {study.tracks.map((track) => (
                    <div
                      key={track.title}
                      className="rounded-xl border border-black/10 bg-[#F5F6F8] p-6 lg:col-span-6"
                    >
                      <h4 className="text-lg font-bold text-[#0E1117]">{track.title}</h4>
                      <p className="mt-1 text-xs font-medium text-[#525866]">{track.subtitle}</p>
                      <ul className="mt-4 max-w-[68ch] space-y-2.5">
                        {track.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2.5 text-sm leading-6 text-[#525866]">
                            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1644D6]" aria-hidden="true" />
                            <span>
                              <RichText text={pt} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {study.campaignShowcase ? (
                  <div className="overflow-hidden rounded-xl border border-black/10 bg-[#0A0B0E] p-6 text-white sm:p-7">
                    <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenLightbox(study.campaignShowcase!.image, study.campaignShowcase!.imageAlt)
                        }
                        className="tactile-press group relative overflow-hidden rounded-lg border border-white/10 bg-[#020B1C] text-left lg:col-span-7"
                        aria-label={`Open full preview: ${study.campaignShowcase.imageAlt}`}
                      >
                        <img
                          src={study.campaignShowcase.image}
                          alt={study.campaignShowcase.imageAlt}
                          width={study.campaignShowcase.imageWidth}
                          height={study.campaignShowcase.imageHeight}
                          style={{
                            aspectRatio: `${study.campaignShowcase.imageWidth} / ${study.campaignShowcase.imageHeight}`,
                          }}
                          loading="lazy"
                          decoding="async"
                          className="w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <div className="flex w-full items-center justify-between border-t border-white/10 bg-[#12141A] px-4 py-2 text-xs text-[#9CA3B2]">
                          <span>{study.campaignShowcase.caption}</span>
                          <Maximize2 className="h-3.5 w-3.5 shrink-0 text-white/80" aria-hidden="true" />
                        </div>
                      </button>

                      <div className="lg:col-span-5">
                        <h4 className="text-xl font-bold text-white">{study.campaignShowcase.title}</h4>
                        <p className="mt-2 text-sm leading-6 text-[#9CA3B2]">
                          <RichText
                            text={study.campaignShowcase.subtitle}
                            strongClassName="font-semibold text-white"
                          />
                        </p>
                        <ul className="mt-4 space-y-2.5">
                          {study.campaignShowcase.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-[#D1D5DB]">
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#34D399]"
                                aria-hidden="true"
                              />
                              <span>
                                <RichText text={item} strongClassName="font-semibold text-white" />
                              </span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-5">
                          <a
                            href={study.campaignShowcase.liveUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="tactile-press inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-white px-4 py-2 text-xs font-semibold text-[#0A0B0E] hover:bg-[#E5E7EE]"
                          >
                            {study.campaignShowcase.liveLabel}
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : null}

                {study.departments && study.departments.length > 0 ? (
                  <div className="rounded-xl border border-black/10 bg-white p-6 sm:p-7">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h4 className="text-base font-bold text-[#0E1117]">
                        Cross-functional teams coordinated
                      </h4>
                      <p className="text-xs text-[#525866] sm:text-sm">
                        Direct day-to-day coordination across ORM, attribution, agencies, compliance, and product.
                      </p>
                    </div>
                    <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      {study.departments.map((dept) => (
                        <div
                          key={dept.name}
                          className="rounded-lg border border-black/10 bg-[#F5F6F8] p-3.5"
                        >
                          <div className="flex items-center gap-2 text-xs font-bold text-[#0E1117]">
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1644D6]" aria-hidden="true" />
                            <span>{dept.name}</span>
                          </div>
                          <p className="mt-1.5 text-xs leading-5 text-[#525866]">{dept.scope}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            ) : study.youtubeTrailer ? (
              <div className="grid gap-8 border-t border-black/10 pt-8 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-5">
                  <p className="max-w-[54ch] text-base leading-7 text-[#0E1117]">
                    <RichText text={study.summary} />
                  </p>
                  <ul className="mt-5 max-w-[60ch] space-y-3">
                    {study.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm leading-6 text-[#525866]">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1644D6]" aria-hidden="true" />
                        <span>
                          <RichText text={bullet} />
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="font-editorial mt-5 border-t border-black/10 pt-4 text-lg leading-snug text-[#525866]">
                    {study.lesson}
                  </p>
                  {study.links && study.links.length > 0 ? (
                    <div className="mt-5 flex flex-wrap gap-3">
                      {study.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="tactile-press inline-flex items-center gap-1.5 rounded-md border border-[#0E1117] bg-white px-4 py-2 text-xs font-semibold text-[#0E1117] hover:bg-[#0E1117] hover:text-white"
                        >
                          {link.label}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>

                <div className="lg:col-span-7">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#525866]">
                      Launch trailer (Blender + AI + ffmpeg)
                    </h4>
                    <a
                      href={study.youtubeTrailer.watchUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1644D6] hover:underline"
                    >
                      Open on YouTube <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                  <div className="relative aspect-video overflow-hidden rounded-xl border border-black/10 bg-[#0A0B0E]">
                    {playingTrailer ? (
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${study.youtubeTrailer.videoId}?autoplay=1&rel=0`}
                        title={study.youtubeTrailer.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPlayingTrailer(true)}
                        aria-label={`Play ${study.youtubeTrailer.title}`}
                        className="group relative h-full w-full text-left"
                      >
                        <img
                          src={study.youtubeTrailer.poster}
                          alt={study.youtubeTrailer.title}
                          width={1280}
                          height={720}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/15"
                        >
                          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#0E1117] shadow-lg transition-transform duration-200 group-hover:scale-105">
                            <Play className="ml-0.5 h-6 w-6 fill-current" />
                          </span>
                        </span>
                        <span className="sr-only">{study.youtubeTrailer.title}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid gap-8 border-t border-black/10 pt-8 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-4">
                  <p className="max-w-[46ch] text-base leading-7 text-[#0E1117]">
                    <RichText text={study.summary} />
                  </p>
                  <p className="font-editorial mt-4 border-t border-black/10 pt-4 text-lg leading-snug text-[#525866]">
                    {study.lesson}
                  </p>
                  {study.links && study.links.length > 0 ? (
                    <div className="mt-5 flex flex-wrap gap-3">
                      {study.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="tactile-press inline-flex items-center gap-1.5 rounded-md border border-[#0E1117] bg-white px-4 py-2 text-xs font-semibold text-[#0E1117] hover:bg-[#0E1117] hover:text-white"
                        >
                          {link.label}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
                  {study.highlights.map((bullet) => (
                    <div
                      key={bullet}
                      className="flex items-start gap-2.5 border-t border-black/10 pt-3.5 text-sm leading-6 text-[#525866]"
                    >
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1644D6]" aria-hidden="true" />
                      <span>
                        <RichText text={bullet} />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Covesight Dedicated Meta Ads & Playable AI UGC Creative Showcase */}
            {study.ugcShowcase ? (
              <div className="mt-12 overflow-hidden rounded-2xl border border-black/10 bg-[#0A0B0E] p-6 text-white sm:p-10">
                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <h4 className="text-2xl font-bold leading-tight text-white">
                      {study.ugcShowcase.title}
                    </h4>
                    <p className="mt-3 max-w-[50ch] text-sm leading-6 text-[#9CA3B2] sm:text-base">
                      <RichText
                        text={study.ugcShowcase.subtitle}
                        strongClassName="font-semibold text-white"
                      />
                    </p>
                    <ul className="mt-6 max-w-[56ch] space-y-3">
                      {study.ugcShowcase.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-[#D1D5DB]">
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#34D399]" aria-hidden="true" />
                          <span>
                            <RichText text={item} strongClassName="font-semibold text-white" />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
                    {study.ugcShowcase.videos.map((vid) => (
                      <div
                        key={vid.id}
                        className="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#12141A]"
                      >
                        <div className="aspect-[9/16] w-full bg-black">
                          <video
                            controls
                            playsInline
                            preload="metadata"
                            poster={vid.poster}
                            aria-label={vid.title}
                            className="h-full w-full object-cover"
                          >
                            <source src={vid.src} type="video/mp4" />
                          </video>
                        </div>
                        <div className="p-3.5">
                          <div className="text-xs font-semibold text-white">{vid.title}</div>
                          <div className="mt-0.5 text-[11px] text-[#34D399]">{vid.format}</div>
                          <p className="mt-2 text-xs leading-5 text-[#9CA3B2]">{vid.hook}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}
