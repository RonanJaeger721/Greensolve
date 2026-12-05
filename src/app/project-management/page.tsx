import Hero from "@/components/Hero";
import ServiceOverview from "@/components/ServiceOverview";
import BuildSequence from "@/components/BuildSequence";
import ProcessTimeline from "@/components/ProcessTimeline";
import ConsultationForm from "@/components/ConsultationForm";
import { deliveryConfigured } from "@/lib/enquiry";
import { pageMetadata } from "@/lib/metadata";
export const dynamic = "force-dynamic";
export const metadata = pageMetadata(
  "Construction Project Management",
  "Discuss construction project management with Greensolve: project objectives, coordination, communication and sustainability considerations.",
  "/project-management",
);
export default function ProjectManagement() {
  return (
    <>
      <Hero
        label="Our current focus / Construction project management"
        image="/images/structure.webp"
        title={
          <>
            Construction project
            <br />
            management <span className="serif">with purpose.</span>
          </>
        }
        subtitle="Structured coordination and a sustainability-conscious perspective for construction projects."
      />
      <section className="service-lead wrap section-space" id="introduction">
        <p className="eyebrow">Bring the moving parts together</p>
        <h2>
          Clear priorities.
          <br />
          Connected people.
          <br />
          <span className="serif">Considered decisions.</span>
        </h2>
        <div>
          <p>
            A construction project brings together many people, resources and
            responsibilities. A shared understanding of objectives helps
            everyone see what needs to happen next.
          </p>
          <p>
            Greensolve’s focus is on the management conversation: understanding
            your requirements, identifying coordination needs and considering
            the resources involved.
          </p>
          <p>
            Start with your project. We’ll discuss whether your requirements
            align with the support Greensolve can provide.
          </p>
        </div>
      </section>
      <BuildSequence />
      <ServiceOverview detailed />
      <ProcessTimeline />
      <section className="enquiry-section wrap section-space">
        <aside>
          <p className="eyebrow">Define the right support</p>
          <h2>
            Start with
            <br />
            <span className="serif">your objectives.</span>
          </h2>
          <p>
            Tell us what you are planning, where the project stands and which
            challenges need attention.
          </p>
          <ul className="enquiry-prompts">
            <li>What outcome are you working towards?</li>
            <li>Which people and activities need coordination?</li>
            <li>What are your timing and resource considerations?</li>
          </ul>
          <p className="scope-note">
            The agreed scope will define responsibilities. Engineering design,
            certification, surveying and direct construction are not implied by
            an enquiry.
          </p>
        </aside>
        <ConsultationForm enabled={deliveryConfigured()} />
      </section>
    </>
  );
}
