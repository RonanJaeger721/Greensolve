"use client";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { proposedFramework } from "@/config/company";
import SectionHeading from "./SectionHeading";
export default function ProcessTimeline() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 45%"],
  });
  const reduced = useReducedMotion();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section className="process-section wrap section-space" ref={ref}>
      <div className="section-top">
        <SectionHeading label="From conversation to coordination">
          Clarity at
          <br />
          <span className="serif">every step.</span>
        </SectionHeading>
        <p>
          Every project starts with understanding. A consultation helps shape a
          management approach around your objectives.
        </p>
      </div>
      <div className="timeline">
        <div className="timeline-track">
          <motion.div style={{ scaleX: reduced ? 1 : scaleX }} />
        </div>
        <ol>
          {proposedFramework.steps.map((step, i) => (
            <li key={step.title}>
              <span className="step-dot" aria-hidden="true" />
              <span className="eyebrow">0{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <p className="scope-note">
        An indicative engagement journey. The final approach and scope are
        agreed for each project.
      </p>
    </section>
  );
}
