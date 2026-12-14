import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SITE_META } from "../data/portfolio";

const NAV_LINKS = [
  { href: "#capabilities", label: "Capabilities" },
  { href: "#reputation", label: "Reputation ops" },
  { href: "#work", label: "Case studies" },
  { href: "#proof", label: "Proof" },
  { href: "#timeline", label: "Timeline" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2DDD3] bg-[#F7F5F0]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#111315]"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-[#111315] font-mono text-xs font-semibold text-[#F7F5F0] transition-colors group-hover:bg-[#BE381B]">
            TR
          </span>
          <span>{SITE_META.name}</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap font-mono text-xs font-medium tracking-wider text-[#4C5258] transition-colors hover:text-[#BE381B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href={SITE_META.resumeHref}
            className="hidden shrink-0 whitespace-nowrap rounded border border-[#D4CEC2] bg-white px-3 py-1.5 font-mono text-xs font-medium text-[#111315] transition-colors hover:border-[#111315] sm:inline-flex"
          >
            CV PDF
          </a>
          <a
            href={SITE_META.calendly}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded bg-[#111315] px-3.5 py-2 text-xs font-semibold text-[#F7F5F0] transition-all hover:bg-[#BE381B] active:translate-y-px"
          >
            Book a call
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded border border-[#D4CEC2] bg-white text-[#111315] lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="border-t border-[#E2DDD3] bg-[#F7F5F0] px-5 py-4 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-mono text-xs font-medium tracking-wider text-[#111315] hover:text-[#BE381B]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={SITE_META.resumeHref}
              onClick={() => setMenuOpen(false)}
              className="font-mono text-xs font-medium tracking-wider text-[#1C6B52]"
            >
              Download CV PDF
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
