import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ROOMS } from "../content";

/* Desktop: the section pins and the row of photos travels sideways with the scroll.
   Phones, tablets and reduced motion: a plain row you can swipe. */
export function InPerson() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const [travel, setTravel] = useState(0);
  /* Photos further along the row start loading one screen before the section arrives. */
  const near = useInView(ref, { once: true, margin: "900px 0px" });

  useEffect(() => {
    const row = track.current;
    if (!row) return;
    const wide = window.matchMedia("(min-width: 64rem)");
    const measure = () => {
      const last = row.lastElementChild;
      if (!last || !wide.matches || still) return setTravel(0);
      const end = last.getBoundingClientRect().right - row.getBoundingClientRect().left + parseFloat(getComputedStyle(row).paddingRight);
      setTravel(Math.max(0, Math.round(end - document.documentElement.clientWidth)));
    };
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(row);
    window.addEventListener("resize", measure);
    return () => {
      watch.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [still]);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.04, 0.96], [0, -travel]);

  return (
    <section id="in-person" className="rooms" aria-labelledby="rooms-title">
      <section ref={ref} style={travel ? { height: `calc(100svh + ${travel}px)` } : undefined} aria-label="Photos from events">
        <div className="rooms-pin">
          <div className="head">
            <h2 id="rooms-title">
              And then <span className="serif">we met</span>
            </h2>
            <p>
              The part no dashboard shows. Workouts around the major crypto conferences with ONE OF US.fit, and AyaCommunity meetups in
              India, Indonesia, Vietnam and the Philippines. I ran the Manila evenings myself.
            </p>
          </div>
          <motion.div className="rooms-track" ref={track} style={{ x }} tabIndex={travel ? undefined : 0}>
            {ROOMS.map((room) => (
              <figure className="room" key={room.place}>
                <div className="room-img" style={{ aspectRatio: `${room.w} / ${room.h}` }}>
                  <img src={room.src} width={room.w} height={room.h} alt={room.alt} loading={near ? "eager" : "lazy"} decoding="async" />
                </div>
                <figcaption>
                  <b>{room.place}</b>
                  <span>{room.what}</span>
                </figcaption>
              </figure>
            ))}
          </motion.div>
        </div>
      </section>
    </section>
  );
}
