import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import NumberFlow from "@number-flow/react";
import { STAGES, type StageContent } from "../content";
import { useIdle } from "../useIdle";

/* Proportions from Magic UI's iPhone frame, redrawn in CSS so the edges stay crisp at any size. */
function Phone({ src, alt }: { src: string; alt: string }) {
  const idle = useIdle();
  return (
    <div className="phone">
      <div className="phone-in">
        <img src={src} alt={alt} loading={idle ? "eager" : "lazy"} decoding="async" />
      </div>
    </div>
  );
}

function Browser({ src, width, height, alt }: { src: string; width: number; height: number; alt: string }) {
  const idle = useIdle();
  return (
    <div className="browser">
      <div className="browser-bar" aria-hidden="true"><i /><i /><i /></div>
      <img src={src} width={width} height={height} alt={alt} loading={idle ? "eager" : "lazy"} decoding="async" />
    </div>
  );
}

/* True once the element has been on screen. */
function useSeen(ref: RefObject<HTMLElement | null>) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const watch = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      setSeen(true);
      watch.disconnect();
    });
    watch.observe(el);
    return () => watch.disconnect();
  }, [ref]);
  return seen;
}

function Score() {
  const edge = useRef<HTMLElement>(null);
  const arrived = useSeen(edge);
  const still = useReducedMotion();
  const [value, setValue] = useState(4.8);
  useEffect(() => {
    if (!still) setValue(3.3);
  }, [still]);
  useEffect(() => {
    if (!arrived || still) return;
    /* The marker sits on the lower edge of the digits: once it shows, the whole 3.3 has been visible. */
    const timer = window.setTimeout(() => setValue(4.8), 150);
    return () => window.clearTimeout(timer);
  }, [arrived, still]);
  const row = (
    <svg viewBox="0 0 520 100" fill="currentColor" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} transform={`translate(${i * 105} 0)`} d="M50 3l14.6 30.6 33.4 4.4-24.5 23.3 6.2 33.4L50 78.5 20.3 94.7l6.2-33.4L2 38l33.4-4.4z" />
      ))}
    </svg>
  );
  return (
    <div className="score" role="img" aria-label="Google Play rating rising from 3.3 to 4.8 out of 5">
      <span className="score-num">
        <NumberFlow value={value} animated={arrived} locales="en-US" format={{ minimumFractionDigits: 1 }} transformTiming={{ duration: 800, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }} />
        <i ref={edge} className="score-edge" aria-hidden="true" />
      </span>
      <div className="stars">
        {row}
        <div className="stars-on" style={{ clipPath: `inset(0 ${100 - (value / 5) * 100}% 0 0)`, transition: arrived ? "clip-path 800ms cubic-bezier(0.23, 1, 0.32, 1)" : "none" }}>
          {row}
        </div>
      </div>
    </div>
  );
}

function NightLoop() {
  const ref = useRef<HTMLVideoElement>(null);
  const seen = useInView(ref, { amount: 0.25 });
  const still = useReducedMotion();
  const idle = useIdle();
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (seen && !still) void video.play().catch(() => undefined);
    else video.pause();
  }, [seen, still]);
  return (
    <div className="night">
      <video ref={ref} src="./videos/milio-night.mp4" poster={idle ? "./images/v5/milio-night-poster.jpg" : undefined} muted loop playsInline preload="none" aria-label="A small fox yawns in front of its burrow at night, from the Milio trailer" />
    </div>
  );
}

/* The bot as a loop: link the accounts once, then campaign, points and raffle, week after week. */
function Loop() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.2 });
  return (
    <div
      ref={ref}
      className={seen ? "loop on" : "loop"}
      role="img"
      aria-label="How the bot worked. People linked Discord, X and their wallet once. After that it went in a circle: join a 24-hour campaign, earn points, win tokens in the raffle. Below it is one of my messages from May 2025 with the names hidden: Congrats on winning the weekly raffles! Just sent you the reward of 20$ of $MIMO."
    >
      <span className="loop-in">Link Discord, X and wallet</span>
      <div className="loop-ring">
        <i className="loop-tail" />
        <span className="loop-step">Join a 24-hour campaign</span>
        <span className="loop-step">Earn points</span>
        <span className="loop-step">Win tokens in the raffle</span>
        <b className="serif">
          and again
          <br />
          next week
        </b>
        <div className="loop-note">
          <img src="./images/hero-thomas-cutout.webp" width={1050} height={1400} alt="" loading="lazy" decoding="async" />
          <p>
            <strong>thomas.mimo</strong> <small>13 May 2025</small>
            <br />
            Congrats <i /> and <i /> winning the weekly raffles! Just sent you the reward of 20$ of $MIMO
          </p>
        </div>
      </div>
    </div>
  );
}

const ART: Record<string, ReactNode> = {
  aya: (
    <>
      <div className="panel-art" />
      <div className="trio">
        <Phone src="./images/v5/aya-seoul.webp" alt="AyaGames runner set in front of Seoul Tower" />
        <Phone src="./images/v5/aya-home.webp" alt="AyaGames home screen inside Telegram, with partner logos and a featured game" />
        <Phone src="./images/v5/aya-dungeon.webp" alt="AyaGames dungeon game in purple pixel art" />
      </div>
    </>
  ),
  m4markets: (
    <>
      <div className="panel-art" />
      <Browser src="./images/m4markets-festive-quest.webp" width={1600} height={1014} alt="M4Markets year-end campaign page with a glowing gift box full of coins" />
    </>
  ),
  kuma: <Loop />,
  mimo: (
    <>
      <Score />
    </>
  ),
  covesight: (
    <>
      <div className="panel-art" />
      <div className="duo">
        <Browser src="./images/v5/covesight-web.webp" width={1600} height={1000} alt="Covesight homepage: a rocky cove at dusk behind two ways to start, a resume or seven quick questions" />
        <Phone src="./images/v5/covesight-app.webp" alt="First screen of the Covesight app: Remote jobs you can actually get, with three sample matches" />
      </div>
    </>
  ),
  milio: (
    <>
      <NightLoop />
      <div className="trio">
        <Phone src="./images/v5/milio-night.webp" alt="Milio at night: a small fox in its bedroom under a string of lights" />
      </div>
    </>
  ),
};

function Stage({ stage, index, count, progress }: { stage: StageContent; index: number; count: number; progress: MotionValue<number> }) {
  const still = useReducedMotion();
  const from = index / (count - 1);
  const to = Math.min(1, (index + 1) / (count - 1));
  const last = index === count - 1;
  const scale = useTransform(progress, [from, to], [1, still || last ? 1 : 0.94]);
  const dim = useTransform(progress, [from, to], [0, last ? 0 : 0.6]);
  return (
    <article className="stage" id={stage.id} style={{ zIndex: index } as CSSProperties}>
      <motion.div className={`panel ${stage.id}`} style={{ scale }}>
        <div className="panel-copy">
          <p className="panel-top">
            <b>
              {stage.who} <em>{stage.job}</em>
            </b>
            <span>{stage.role}</span>
          </p>
          <div className="panel-mid">
            <h3>{stage.title}</h3>
            <p className="panel-text">{stage.text}</p>
            {stage.links ? (
              <p className="panel-links">
                {stage.links.map((link) => (
                  <a key={link.href} className="line-link" href={link.href}>
                    {link.label}
                  </a>
                ))}
              </p>
            ) : null}
          </div>
          <dl className="facts">
            {stage.facts.map(([value, label]) => (
              <div key={label}>
                <dt>{value}</dt>
                <dd>{label}</dd>
              </div>
            ))}
          </dl>
        </div>
        {ART[stage.id]}
        <motion.div className="panel-dim" style={{ opacity: dim }} aria-hidden="true" />
      </motion.div>
    </article>
  );
}

export function Stages() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <section id="work" aria-labelledby="work-title">
      <div className="head">
        <h2 id="work-title">
          Selected <span className="serif">work</span>
        </h2>
        <p>How I’ve brought users in, kept them, and built what was missing. Four times for companies, twice for products of my own.</p>
      </div>
      <div className="stages-stack" ref={ref}>
        {STAGES.map((stage, i) => (
          <Stage key={stage.id} stage={stage} index={i} count={STAGES.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}
