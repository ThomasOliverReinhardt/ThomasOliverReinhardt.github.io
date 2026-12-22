import { useCallback, useEffect, useRef } from "react";
import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { Cover } from "./components/Cover";
import { Career, Contact, Hire, Quote } from "./components/Closing";
import { Header } from "./components/Header";
import { InPerson } from "./components/InPerson";
import { Stages } from "./components/Stages";
import { Numbers, Statement } from "./components/Statement";

export default function App() {
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const instance = new Lenis({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    lenis.current = instance;
    let frame = requestAnimationFrame(function loop(now) {
      instance.raf(now);
      frame = requestAnimationFrame(loop);
    });
    return () => {
      cancelAnimationFrame(frame);
      instance.destroy();
      lenis.current = null;
    };
  }, []);

  const navigate = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    history.replaceState(null, "", id === "top" ? location.pathname : `#${id}`);
    const offset = id === "work" || id === "career" ? -110 : id === "contact" ? -68 : 0;
    if (lenis.current) lenis.current.scrollTo(target, { offset });
    else window.scrollTo(0, target.getBoundingClientRect().top + window.scrollY + offset);
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#work">
        Skip to the work
      </a>
      <Header onNavigate={navigate} />
      <main>
        <Cover onNavigate={navigate} />
        <Statement />
        <Numbers />
        <Stages />
        <InPerson />
        <Quote />
        <Hire />
        <Career />
        <Contact />
      </main>
    </MotionConfig>
  );
}
