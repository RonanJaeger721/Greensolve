"use client";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import SectionHeading from "./SectionHeading";
export default function BuildSequence() {
  const target = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start 80%", "end 30%"],
  });
  const fillOpacity = useTransform(scrollYProgress, [0.2, 0.8], [0, 1]);
  const rise = useTransform(scrollYProgress, [0.15, 0.85], [32, 0]);
  const line = useTransform(scrollYProgress, [0, 0.5], [reduced ? 1 : 0, 1]);
  return (
    <section className="build-sequence section-space" ref={target}>
      <div className="wrap build-layout">
        <div>
          <SectionHeading label="The bigger picture">
            A strong project
            <br />
            starts with a<br />
            <span className="serif">clear framework.</span>
          </SectionHeading>
          <p>
            People. Resources. Decisions. Construction project management brings
            the moving parts into a shared picture.
          </p>
          <p className="diagram-caption">
            Conceptual illustration of coordinated development
          </p>
        </div>
        <div className="blueprint">
          <svg
            viewBox="0 0 600 450"
            role="img"
            aria-label="An architectural line drawing becomes a complete structure as the section scrolls into view"
          >
            <defs>
              <pattern
                id="grid"
                width="30"
                height="30"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M30 0H0V30"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth=".3"
                />
              </pattern>
            </defs>
            <rect width="600" height="450" fill="url(#grid)" opacity=".28" />
            <path
              d="M40 330 300 430 560 280 300 190Z"
              fill="none"
              stroke="currentColor"
              opacity=".2"
            />
            <motion.g
              style={{
                opacity: reduced ? 1 : fillOpacity,
                y: reduced ? 0 : rise,
              }}
            >
              <path d="m145 145 235-80 80 32-235 82Z" fill="#dce4d1" />
              <path d="m145 145 80 34v174l-80-35Z" fill="#bacbb4" />
              <path d="m225 179 235-82v174l-235 82Z" fill="#6c8b70" />
              <path
                d="m250 202 75-26v128l-75 26ZM347 169l81-28v129l-81 27Z"
                fill="#173d32"
              />
              <path d="m145 277 315-109v16L145 293Z" fill="#e8ece5" />
              <path
                d="m162 151 15 7v166l-15-6ZM210 173l15 6v174l-15-7Z"
                fill="#f8f8f4"
              />
            </motion.g>
            <motion.path
              d="m145 318 80 35 235-82V97l-80-32-235 80v173m0-173 80 34 235-82M225 179v174m-80-76 315-109M145 209l315-109M177 159v173M278 161v174M330 142v175M383 124v174M435 106v174"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              style={{ pathLength: line }}
            />
            <path
              d="m100 150 0 173m-6-173h12m-12 173h12m50 34 75 33 242-85m-317 46v12m75 21v12m242-97v12"
              fill="none"
              stroke="currentColor"
              opacity=".4"
            />
            <circle cx="145" cy="145" r="4" fill="currentColor" />
            <circle cx="460" cy="271" r="4" fill="currentColor" />
          </svg>
          <div className="blueprint-labels">
            <span>Plan with intention</span>
            <span>Coordinate with clarity</span>
            <span>Build lasting value</span>
          </div>
        </div>
      </div>
    </section>
  );
}
