import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import SustainabilityPrinciples from "@/components/SustainabilityPrinciples";
import ContactCTA from "@/components/ContactCTA";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "About Greensolve",
  "A responsible approach to enterprise. Discover Greensolve’s sustainability philosophy and current Construction Project Management focus.",
  "/about",
);
export default function About() {
  return (
    <>
      <Hero
        label="About Greensolve"
        image="/images/architecture.webp"
        title={
          <>
            A responsible
            <br />
            approach to <span className="serif">enterprise.</span>
          </>
        }
        subtitle="Creating wealth through sustainable, environmentally conscious solutions. Growing with purpose, one considered step at a time."
      />
      <section className="manifesto wrap section-space" id="introduction">
        <p className="eyebrow">The belief behind the business</p>
        <h2>
          Progress should create value.
          <br />
          <span className="serif">And consider its impact.</span>
        </h2>
        <div className="manifesto-body">
          <p>
            Greensolve’s philosophy brings commercial ambition and environmental
            responsibility into the same conversation. We believe enterprise
            should consider the resources it uses, the communities it touches
            and the value it leaves behind.
          </p>
          <p>
            Sustainable development is our guiding principle. It means seeking
            practical solutions that limit adverse environmental impact while
            remaining commercially viable over the long term.
          </p>
        </div>
      </section>
      <SustainabilityPrinciples />
      <section className="about-focus wrap section-space">
        <div className="about-focus-image">
          <Image
            src="/images/construction.webp"
            alt="Active construction site, illustrative stock photography"
            fill
            sizes="(max-width:700px) 100vw, 45vw"
          />
        </div>
        <div>
          <SectionHeading label="Where our focus is today">
            A clear focus.
            <br />
            <span className="serif">A lasting foundation.</span>
          </SectionHeading>
          <p>
            Our current commercial focus is Construction Project Management. The
            website reflects this deliberate focus, giving clients a clear place
            to discuss their construction management needs.
          </p>
          <p>
            Our wider ambition will develop through measured, market-led
            decisions. Each additional business line should have the opportunity
            to establish itself commercially before the next is introduced.
          </p>
          <Link className="text-link" href="/project-management">
            Explore our current focus{" "}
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
