import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SITE_META } from "../data/portfolio";

interface HeaderProps {
  onNavigateTo: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: "work", label: "Work" },
  { id: "capabilities", label: "Capabilities" },
  { id: "reputation", label: "Reputation" },
  { id: "proof", label: "Proof" },
  { id: "timeline", label: "Chronology" },
];

function getTimezonesLabel(): string {
  try {
    const now = new Date();
    const berlin = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Berlin",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(now);
    const manila = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Manila",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(now);
    return `DE ${berlin} · MNL ${manila}`;
  } catch {
    return "EU + APAC";
  }
}

export function Header({ onNavigateTo }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [clock, setClock] = useState(getTimezonesLabel);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setClock(getTimezonesLabel());
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  function handleNavClick(sectionId: string) {
    setMenuOpen(false);
    onNavigateTo(sectionId);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0B0E]/85 text-white backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex max-w-[88rem] items-center justify-between px-5 py-2.5 sm:px-10 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("top");
          }}
          className="justify-self-start text-sm font-semibold tracking-[-0.02em] text-white transition-opacity hover:opacity-80"
        >
          {SITE_META.name}
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.id);
              }}
              className="whitespace-nowrap text-[13px] font-medium text-[#9CA3B2] transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center justify-self-end gap-3">
          <span
            aria-label="Current local times in Germany and Manila"
            className="hidden font-mono text-[11px] text-[#9CA3B2] tabular-nums xl:inline"
          >
            {clock}
          </span>
          <a
            href={SITE_META.resumeHref}
            className="hidden shrink-0 whitespace-nowrap rounded-md border border-white/15 px-3 py-1.5 text-xs font-medium text-[#E5E7EE] transition-colors hover:border-white/40 hover:text-white sm:inline-flex"
          >
            CV PDF
          </a>
          <a
            href={SITE_META.calendly}
            target="_blank"
            rel="noreferrer noopener"
            className="tactile-press inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-md bg-[#1644D6] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1E52F0]"
          >
            Book a call
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-white/15 text-white lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="border-t border-white/10 bg-[#0A0B0E] px-5 py-5 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className="text-sm font-medium text-[#E5E7EE] hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href={SITE_META.resumeHref}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-[#6B96FF]"
            >
              Download CV PDF
            </a>
            <span className="pt-2 font-mono text-xs text-[#9CA3B2] tabular-nums">{clock}</span>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
