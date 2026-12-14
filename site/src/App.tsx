import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { AnimatePresence, MotionConfig } from "motion/react";
import { CapabilityMatrix } from "./components/CapabilityMatrix";
import { CaseStudiesSection } from "./components/CaseStudiesSection";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { LightboxModal } from "./components/LightboxModal";
import { ProofArchiveSection } from "./components/ProofArchiveSection";
import { TimelineSection } from "./components/TimelineSection";
import { ToolsAndContact } from "./components/ToolsAndContact";
import type { CaseStudyId } from "./data/portfolio";

export default function App() {
  const [activeStudy, setActiveStudy] = useState<CaseStudyId>("covesight");
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);
  const [timelineExpanded, setTimelineExpanded] = useState(
    () => typeof window !== "undefined" && window.location.hash === "#timeline",
  );
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    function handleHashChange() {
      if (window.location.hash === "#timeline") {
        setTimelineExpanded(true);
      }
    }
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    }
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (lightbox) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [lightbox]);

  const syncLenisLayout = useCallback(() => {
    window.setTimeout(() => {
      lenisRef.current?.resize();
    }, 360);
  }, []);

  const navigateToSection = useCallback((sectionId: string) => {
    if (sectionId === "timeline") {
      setTimelineExpanded(true);
    }

    window.requestAnimationFrame(() => {
      lenisRef.current?.resize();
      const el = document.getElementById(sectionId);
      if (!el) return;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (lenisRef.current && !prefersReduced) {
        lenisRef.current.scrollTo(el, { offset: -64 });
      } else {
        el.scrollIntoView({ behavior: "auto" });
      }
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0A0B0E] text-[#0E1117]">
        <Header onNavigateTo={navigateToSection} />
        <main>
          <Hero onSelectStudy={setActiveStudy} onNavigateTo={navigateToSection} />
          <CaseStudiesSection
            activeId={activeStudy}
            onSelect={setActiveStudy}
            onOpenLightbox={(src, alt) => setLightbox({ src, alt })}
          />
          <CapabilityMatrix
            onSelectStudy={setActiveStudy}
            onNavigateTo={navigateToSection}
            onLayoutChange={syncLenisLayout}
          />
          <ProofArchiveSection onOpenLightbox={(src, alt) => setLightbox({ src, alt })} />
          <TimelineSection
            expanded={timelineExpanded}
            onToggle={() => {
              setTimelineExpanded((prev) => !prev);
              syncLenisLayout();
            }}
          />
          <ToolsAndContact />
        </main>
        <AnimatePresence>
          {lightbox ? (
            <LightboxModal
              key={lightbox.src}
              src={lightbox.src}
              alt={lightbox.alt}
              onClose={() => setLightbox(null)}
            />
          ) : null}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
