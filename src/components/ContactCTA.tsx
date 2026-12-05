import Link from "next/link";
export default function ContactCTA() {
  return (
    <section className="contact-cta">
      <div className="wrap">
        <p className="eyebrow">Your project. A considered beginning.</p>
        <div className="contact-cta-row">
          <h2>
            Let’s build something
            <br />
            <span className="serif">responsible.</span>
          </h2>
          <Link href="/contact#enquiry" className="round-link">
            <span>
              Request a <br />
              consultation
            </span>
            <span className="cta-corner" aria-hidden="true" />
          </Link>
        </div>
        <p>
          Have a construction project that requires structured management and
          coordination? Start a conversation with Greensolve.
        </p>
        <Link className="text-link" href="/contact">
          Contact Greensolve
        </Link>
      </div>
    </section>
  );
}
