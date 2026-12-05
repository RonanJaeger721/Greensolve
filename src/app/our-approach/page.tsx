import Link from "next/link";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import ProcessTimeline from "@/components/ProcessTimeline";
import ContactCTA from "@/components/ContactCTA";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Our Approach",
  "One strong business line at a time. Greensolve’s principles of responsible development, commercial viability and disciplined expansion.",
  "/our-approach",
);
const approach = [
  [
    "Environmental considerations",
    "Keep environmental impact in view. Consider how resource choices and waste awareness can inform a project’s decisions.",
  ],
  [
    "Commercial viability",
    "Responsible ideas need a sound commercial foundation. Lasting value depends on solutions that can support themselves over time.",
  ],
  [
    "Project-focused execution",
    "Begin with the project’s objectives. Define the relevant management requirements and agree responsibilities before implementation.",
  ],
  [
    "Continuous improvement",
    "Use reflection and feedback to inform better decisions as work develops. Improvement starts with paying attention.",
  ],
  [
    "Responsible expansion",
    "Assess future opportunities carefully. Introduce and grow each business line on its own merits before extending the brand.",
  ],
];
export default function Approach() {
  return (
    <>
      <section className="approach-hero wrap">
        <p className="eyebrow">Our approach / Sustainable innovation</p>
        <h1>
          One strong
          <br />
          business line
          <br />
          <span className="serif">at a time.</span>
        </h1>
        <div className="approach-hero-bottom">
          <p>
            Thoughtful development starts with focus. We believe in establishing
            a strong foundation, then growing with discipline.
          </p>
          <Link className="text-link" href="#introduction">
            Explore our guiding principles{" "}
            <span className="small-plus" aria-hidden="true">
              +
            </span>
          </Link>
        </div>
        <span className="approach-arc" aria-hidden="true" />
      </section>
      <section className="approach-intro" id="introduction">
        <div className="wrap">
          <div>
            <SectionHeading label="Our guiding principles" light>
              Ambition, grounded
              <br />
              in <span className="serif">responsibility.</span>
            </SectionHeading>
            <p>
              Greensolve’s approach connects environmental awareness with the
              practical realities of running a business and managing a project.
            </p>
          </div>
          <div className="approach-image">
            <Image
              src="/images/architecture.webp"
              alt="Architectural detail, illustrative stock photography"
              fill
              sizes="(max-width:700px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>
      <section className="approach-essays wrap section-space">
        {approach.map(([title, text], i) => (
          <article key={title}>
            <p className="eyebrow">0{i + 1}</p>
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
        ))}
      </section>
      <ProcessTimeline />
      <ContactCTA />
    </>
  );
}
