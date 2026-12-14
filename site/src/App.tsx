import { useState } from "react";
import { CapabilityMatrix } from "./components/CapabilityMatrix";
import { CaseStudiesSection } from "./components/CaseStudiesSection";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { LightboxModal } from "./components/LightboxModal";
import { ProofArchiveSection } from "./components/ProofArchiveSection";
import { ReputationOpsSection } from "./components/ReputationOpsSection";
import { TimelineSection } from "./components/TimelineSection";
import { ToolsAndContact } from "./components/ToolsAndContact";
import type { CaseStudyId } from "./data/portfolio";

export default function App() {
  const [activeStudy, setActiveStudy] = useState<CaseStudyId>("m4markets");
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#111315]">
      <Header />
      <main>
        <Hero onSelectStudy={setActiveStudy} />
        <CapabilityMatrix onSelectStudy={setActiveStudy} />
        <ReputationOpsSection />
        <CaseStudiesSection
          activeId={activeStudy}
          onSelect={setActiveStudy}
          onOpenLightbox={(src, alt) => setLightbox({ src, alt })}
        />
        <ProofArchiveSection onOpenLightbox={(src, alt) => setLightbox({ src, alt })} />
        <TimelineSection />
        <ToolsAndContact />
      </main>
      {lightbox ? (
        <LightboxModal
          src={lightbox.src}
          alt={lightbox.alt}
          onClose={() => setLightbox(null)}
        />
      ) : null}
    </div>
  );
}
