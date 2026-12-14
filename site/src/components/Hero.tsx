import { useRef, type MouseEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowDownRight, FileText } from "lucide-react";
import { EDITORIAL_ASSETS, HERO_CONTENT, SITE_META, type CaseStudyId } from "../data/portfolio";
import { RichText } from "./RichText";

interface HeroProps {
  onSelectStudy: (id: CaseStudyId) => void;
  onNavigateTo: (sectionId: string) => void;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const LEDGER_LINKS: { id: CaseStudyId; title: string; metric: string }[] = [
  { id: "covesight", title: "Covesight", metric: "Web/iOS/Android + Meta AI UGC ads" },
  { id: "m4markets", title: "M4Markets", metric: "7-market APAC strategy & Mini App" },
  { id: "mimo", title: "Parallel & Kuma", metric: "$80M peak DeFi TVL · 161.8k X followers" },
  { id: "mimo", title: "TenX", metric: "3.3 to 4.6 App Store lift in 2 wks" },
];

export function Hero({ onSelectStudy, onNavigateTo }: HeroProps) {
  const stageRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"],
  });

  // Multi-plane scroll parallax gated properly under reduced motion
  const watermarkX = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : -32]);
  const watermarkY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 60]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 24]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, prefersReduced ? 1 : 1.03]);

  // Subtle fine-pointer displacement on subject only (no static radial gradient glow)
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 24 });
  const subjectShiftX = useTransform(smoothX, [0, 1], [prefersReduced ? 0 : 6, prefersReduced ? 0 : -6]);
  const subjectShiftY = useTransform(smoothY, [0, 1], [prefersReduced ? 0 : 4, prefersReduced ? 0 : -4]);

  function handlePointerMove(e: MouseEvent<HTMLElement>) {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      pointerX.set((e.clientX - rect.left) / rect.width);
      pointerY.set((e.clientY - rect.top) / rect.height);
    }
  }

  function handleJumpToStudy(id: CaseStudyId) {
    onSelectStudy(id);
    onNavigateTo("work");
  }

  return (
    <section
      id="top"
      ref={stageRef}
      onMouseMove={handlePointerMove}
      className="relative flex min-h-[calc(100dvh-var(--header-h))] flex-col justify-between overflow-hidden border-b border-white/10 bg-[#0A0B0E] text-white"
    >
      {/* Plane 2 (Desktop): Monumental watermark cropping cleanly behind Thomas & above bottom ledger */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[4.75rem] hidden overflow-hidden select-none lg:block"
      >
        <motion.div
          style={{ x: watermarkX, y: watermarkY }}
          className="whitespace-nowrap pl-10 font-sans text-[clamp(6rem,12.2vw,11rem)] font-bold leading-[0.82] tracking-[-0.04em] text-white/[0.045]"
        >
          REINHARDT
        </motion.div>
      </div>

      {/* Main compositional stage */}
      <div className="relative mx-auto flex w-full max-w-[88rem] flex-1 flex-col justify-between px-5 pt-8 sm:px-10 sm:pt-12 lg:pt-14">
        <div className="grid flex-1 items-end gap-8 lg:grid-cols-12 lg:gap-8">
          {/* Plane 4: Editorial Typography & CTAs (First on both Desktop & Mobile so CTA sits above 390px fold) */}
          <div className="relative z-20 pb-6 lg:col-span-7 lg:self-center lg:pb-14">
            <h1 className="text-[clamp(2.55rem,5.2vw,5.1rem)] font-bold leading-[1.05] tracking-[-0.035em] text-white">
              <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                <motion.span
                  initial={prefersReduced ? false : { y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.42, ease: EASE_OUT }}
                  className="block"
                >
                  Strategy, community &amp; growth.
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                <motion.span
                  initial={prefersReduced ? false : { y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.46, delay: 0.08, ease: EASE_OUT }}
                  className="font-editorial block font-normal leading-[1.03] tracking-[-0.015em] text-[#E5E7EE]"
                >
                  Built and run hands-on.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.14, ease: EASE_OUT }}
              className="mt-5 max-w-[54ch] text-base leading-7 text-[#B4BCCB] sm:mt-7 sm:text-lg sm:leading-8"
            >
              <RichText text={HERO_CONTENT.subhead} strongClassName="font-semibold text-white" />
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.2, ease: EASE_OUT }}
              className="mt-7 flex flex-wrap items-center gap-6"
            >
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateTo("work");
                }}
                className="tactile-press inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-[#0A0B0E] hover:bg-[#E5E7EE]"
              >
                Explore selected work
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SITE_META.resumeHref}
                className="inline-flex items-center gap-2 border-b border-white/30 pb-1 text-sm font-medium text-white transition-colors hover:border-[#6B96FF] hover:text-[#6B96FF]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Download CV PDF
              </a>
            </motion.div>

            {/* Separate Mobile Art Direction: compact portrait positioned BELOW primary CTA */}
            <div className="mt-8 overflow-hidden rounded-xl bg-[#12141A] media-outline-dark sm:max-w-sm lg:hidden">
              <img
                src={EDITORIAL_ASSETS.heroStudio}
                alt="Editorial studio portrait of Thomas Oliver Reinhardt"
                width={1200}
                height={1600}
                decoding="async"
                className="aspect-[4/3] max-h-[36svh] w-full object-cover object-[50%_15%]"
              />
            </div>
          </div>

          {/* Plane 3: Desktop Transparent Cutout (outer entrance wrapper separated from scroll/pointer inner motion) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT }}
            className="relative z-10 hidden h-full items-end justify-end lg:col-span-5 lg:flex"
          >
            <motion.div
              style={{
                y: portraitY,
                scale: portraitScale,
                x: subjectShiftX,
                translateY: subjectShiftY,
              }}
              className="relative flex w-full max-w-[31rem] justify-end"
            >
              <img
                src={EDITORIAL_ASSETS.heroCutout}
                alt="Thomas Oliver Reinhardt, Community Engagement Lead and builder"
                width={1050}
                height={1400}
                decoding="async"
                className="max-h-[76vh] w-auto select-none object-contain object-bottom"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0A0B0E] via-[#0A0B0E]/60 to-transparent"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Architectural Bottom Index Strip (solid obsidian masks watermark foot cleanly) */}
        <div className="relative z-20 border-t border-white/10 bg-[#0A0B0E] py-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {LEDGER_LINKS.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => handleJumpToStudy(item.id)}
                className="group flex items-center justify-between gap-3 text-left transition-colors"
              >
                <div>
                  <span className="block text-sm font-semibold text-white group-hover:text-[#6B96FF]">
                    {item.title}
                  </span>
                  <span className="mt-0.5 block font-mono text-xs text-[#9CA3B2] tabular-nums group-hover:text-[#E5E7EE]">
                    {item.metric}
                  </span>
                </div>
                <ArrowDownRight
                  className="h-4 w-4 shrink-0 text-[#9CA3B2] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#6B96FF]"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
