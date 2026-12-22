import { useEffect, useState } from "react";
import { LINKS, NAV } from "../content";

function time(zone: string) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: zone, hour: "2-digit", minute: "2-digit" }).format(new Date());
}

export function Header({ onNavigate }: { onNavigate: (id: string) => void }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [clock, setClock] = useState("");

  useEffect(() => {
    const tick = () => setClock(`Berlin ${time("Europe/Berlin")}, Manila ${time("Asia/Manila")}`);
    tick();
    const timer = window.setInterval(tick, 20_000);
    const onScroll = () => setSolid(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", close);
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className={solid && !open ? "header solid" : "header"}>
        <div className="header-row">
          <a className="header-name" href="#top" onClick={go("top")}>
            Thomas Reinhardt
          </a>
          <nav aria-label="Main">
            <ul>
              {NAV.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} onClick={go(item.id)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header-side">
            <span className="clock">{clock}</span>
            <a className="btn" href={LINKS.calendly}>
              Book a call
            </a>
            <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((v) => !v)}>
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>
      {open ? (
        <div className="sheet" id="menu">
          <nav aria-label="Menu">
            {NAV.map((item) => (
              <div key={item.id}>
                <a href={`#${item.id}`} onClick={go(item.id)}>
                  {item.label}
                </a>
              </div>
            ))}
          </nav>
          <a className="btn" href={LINKS.calendly}>
            Book a call
          </a>
          <a className="btn btn-ghost" href={LINKS.cv}>
            Download CV
          </a>
        </div>
      ) : null}
    </>
  );
}
