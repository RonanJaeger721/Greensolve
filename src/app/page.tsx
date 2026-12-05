import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import ServiceOverview from "@/components/ServiceOverview";
import SustainabilityPrinciples from "@/components/SustainabilityPrinciples";
import BuildSequence from "@/components/BuildSequence";
import ProcessTimeline from "@/components/ProcessTimeline";
import EditorialGallery from "@/components/EditorialGallery";
import ContactCTA from "@/components/ContactCTA";
import ScrollReveal from "@/components/ScrollReveal";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Sustainable Innovation & Construction Project Management",
  "Greensolve brings a sustainability-led perspective to construction project management, responsible development and long-term value.",
);
export default function Home() {
  return (
    <>
      <Hero
        home
        label="Greensolve / Sustainable innovation"
        title={
          <>
            Building responsibly.
            <br />
            Creating <span className="serif">lasting value.</span>
          </>
        }
        subtitle="Greensolve brings a sustainability-led perspective to construction project management, connecting responsible development with practical project coordination."
      />
      <section className="intro-section wrap section-space" id="introduction">
        <ScrollReveal className="intro-image">
          <Image
            src="/images/architecture.webp"
            alt="Architectural concrete and blue glazing, illustrative stock photography"
            fill
            sizes="(max-width: 700px) 100vw, 45vw"
          />
          <span className="image-tag">Built on considered decisions.</span>
        </ScrollReveal>
        <ScrollReveal className="intro-copy">
          <SectionHeading label="Introducing Greensolve">
            Progress
            <br />
            with <span className="serif">purpose.</span>
          </SectionHeading>
          <p>
            Greensolve is guided by a belief that commercial progress and
            environmental responsibility should work together.
          </p>
          <p>
            Our approach centres on developing solutions that create long-term
            value while remaining mindful of their impact on people, resources
            and the environment.
          </p>
          <p className="focus-statement">
            Our current focus is Construction Project Management.
          </p>
          <Link className="text-link" href="/about">
            Learn about Greensolve{" "}
            <span className="small-plus" aria-hidden="true">
              +
            </span>
          </Link>
        </ScrollReveal>
      </section>
      <div className="wrap">
        <div className="section-divider" />
      </div>
      <ServiceOverview />
      <BuildSequence />
      <SustainabilityPrinciples />
      <ProcessTimeline />
      <section className="editorial-banner">
        <Image
          src="/images/structure.webp"
          alt="Concrete structure and tower crane, illustrative stock photography"
          fill
          sizes="100vw"
        />
        <div className="banner-shade" />
        <div className="wrap">
          <p className="eyebrow">Decisions today. Value tomorrow.</p>
          <h2>
            The future is built
            <br />
            through <span className="serif">better decisions.</span>
          </h2>
        </div>
      </section>
      <EditorialGallery />
      <section className="vision-section wrap section-space">
        <div>
          <p className="eyebrow">A measured ambition</p>
          <h2>
            A platform for
            <br />
            <span className="serif">sustainable innovation.</span>
          </h2>
        </div>
        <div>
          <p>
            Our long-term vision is to develop commercially sustainable
            solutions across carefully selected sectors.
          </p>
          <p>
            Each future business line will be evaluated, introduced and
            developed on its own merits, with the aim of creating lasting value.
          </p>
          <Link className="text-link" href="/our-approach">
            One strong business line at a time{" "}
            <span className="small-plus" aria-hidden="true">
              +
            </span>
          </Link>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
