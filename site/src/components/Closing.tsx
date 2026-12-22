import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { CAREER, LINKS } from "../content";

export function Quote() {
  return (
    <section className="quote" aria-label="Recommendation">
      <figure>
        <p className="quote-lead">On leading the community and shaping the product at the same time</p>
        <blockquote>“It’s rare to find someone who can operate so effectively across those two areas.”</blockquote>
        <figcaption className="quote-by">
          <b>Rafik Fellal</b>
          <span>, Growth at Mimo Capital, my manager for four years.</span>{" "}
          <a className="line-link" href={LINKS.recommendation}>
            Read it on LinkedIn
          </a>
        </figcaption>
      </figure>
    </section>
  );
}

export function Career() {
  return (
    <section id="career" className="career" aria-labelledby="career-title">
      <div className="head">
        <h2 id="career-title">Career</h2>
        <p>
          I trained as an electronics technician and came to tech through a group chat.{" "}
          <a className="line-link" style={{ color: "#fff" }} href={LINKS.cv}>
            Download the full CV
          </a>
        </p>
      </div>
      <ol className="rows">
        {CAREER.map((job) => (
          <li className="row-job" key={job.when + job.role}>
            <span className="when">{job.when}</span>
            <h3>{job.role}</h3>
            <p>
              <b>{job.where}</b>
              <span>{job.note}</span>
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], [still ? "0%" : "14%", "0%"]);
  return (
    <section id="contact" ref={ref} className="contact" aria-labelledby="contact-title">
      <div className="contact-in">
        <div>
          <h2 id="contact-title">
            What do your users <span className="serif">keep asking for?</span>
          </h2>
          <p className="contact-lead">Tell me in a few lines. I’ll write back with how I’d start.</p>
          <div className="row">
            <a className="btn" href={`mailto:${LINKS.email}?subject=What%20our%20users%20keep%20asking%20for`}>
              Email me
            </a>
            <a className="btn btn-ghost" href={LINKS.calendly}>
              Book 30 minutes
            </a>
          </div>
        </div>
        <footer className="contact-foot">
          <span>Based in Manila. Native German, fluent English.</span>
          <ul>
            <li>
              <a className="line-link" href={LINKS.linkedin}>LinkedIn</a>
            </li>
            <li>
              <a className="line-link" href={LINKS.github}>GitHub</a>
            </li>
            <li>
              <a className="line-link" href={LINKS.cv}>CV</a>
            </li>
          </ul>
        </footer>
      </div>
      <motion.div className="contact-face" style={{ y }} aria-hidden="true">
        <img src="./images/hero-thomas-cutout.webp" width={1050} height={1400} alt="" loading="lazy" decoding="async" />
      </motion.div>
    </section>
  );
}
