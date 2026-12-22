import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import NumberFlow from "@number-flow/react";
import { NUMBERS, STATEMENT } from "../content";

/* Adapted from Magic UI's text-reveal: words light up as the paragraph crosses the screen. */
function Word({ children, progress, range, still }: { children: string; progress: MotionValue<number>; range: [number, number]; still: boolean }) {
  const opacity = useTransform(progress, range, [still ? 1 : 0.17, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const still = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.86", "end 0.5"] });
  const words = STATEMENT.split(" ");
  return (
    <section className="statement" aria-label="What I do">
      <p ref={ref}>
        {words.map((word, i) => (
          <Word key={i} progress={scrollYProgress} still={still} range={[i / words.length, Math.min(1, (i + 2.5) / words.length)]}>
            {word}
          </Word>
        ))}
      </p>
    </section>
  );
}

function Count({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const still = useReducedMotion();
  const [shown, setShown] = useState(value);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (still || !window.matchMedia("(min-width: 64rem)").matches) return;
    const low = 10 ** (String(value).length - 1);
    setShown(value === low ? low / 10 : low);
    setArmed(true);
  }, [still]);
  useEffect(() => {
    if (armed && seen) setShown(value);
  }, [armed, seen, value]);

  return (
    <span ref={ref}>
      <NumberFlow value={shown} locales="en-US" suffix={suffix} transformTiming={{ duration: 1100, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }} />
    </span>
  );
}

export function Numbers() {
  return (
    <dl className="numbers">
      {NUMBERS.map((n) => (
        <div className="number" key={n.label}>
          <dt>
            <Count value={n.value} suffix={n.suffix} />
          </dt>
          <dd>{n.label}</dd>
        </div>
      ))}
    </dl>
  );
}
