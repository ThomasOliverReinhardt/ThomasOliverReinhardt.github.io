import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { LINKS } from "../content";
import { MASTHEAD } from "../masthead";

const Light = lazy(() => import("./CoverLight"));

export function Cover({ onNavigate }: { onNavigate: (id: string) => void }) {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const mastY = useTransform(scrollYProgress, [0, 1], ["0%", still ? "0%" : "46%"]);
  const faceY = useTransform(scrollYProgress, [0, 1], ["0%", still ? "0%" : "9%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", still ? "0%" : "-30%"]);

  return (
    <section id="top" ref={ref} className="cover" aria-label="Introduction">
      <div className="cover-light" aria-hidden="true">
        {ready ? (
          <Suspense fallback={null}>
            <Light still={Boolean(still)} />
          </Suspense>
        ) : null}
      </div>

      <motion.div className="cover-mast" style={{ y: mastY }} aria-hidden="true">
        <svg viewBox={`0 0 ${MASTHEAD.width} ${MASTHEAD.height}`} fill="#fff">
          {MASTHEAD.letters.map((d, i) => (
            <path key={i} d={d} style={{ "--i": i } as CSSProperties} />
          ))}
        </svg>
      </motion.div>

      <motion.div className="cover-face" style={{ y: faceY }}>
        <img
          src="./images/hero-thomas-cutout.webp"
          alt="Portrait of Thomas Reinhardt in a charcoal sweater"
          width={1050}
          height={1400}
          fetchPriority="high"
        />
      </motion.div>
      <div className="cover-floor" />

      <motion.div className="cover-copy" style={{ y: copyY }}>
        <h1>
          <span className="late" style={{ "--d": "380ms" } as CSSProperties}>
            I run communities
          </span>{" "}
          <span className="serif late" style={{ "--d": "460ms" } as CSSProperties}>
            and build what they ask for.
          </span>
        </h1>
        <div className="cover-side late" style={{ "--d": "580ms" } as CSSProperties}>
          <p>Community and growth lead. Eight years in fintech, crypto and consumer apps, across Europe and Asia.</p>
          <div className="row">
            <a
              className="btn"
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("work");
              }}
            >
              See the work
            </a>
            <a className="btn btn-ghost" href={LINKS.cv}>
              Download CV
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
