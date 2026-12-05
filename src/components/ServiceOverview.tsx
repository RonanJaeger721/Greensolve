import Link from "next/link";
import { businessLines } from "@/config/company";
export default function ServiceOverview({
  detailed = false,
}: {
  detailed?: boolean;
}) {
  return (
    <section
      className="focus-section wrap section-space"
      aria-labelledby="focus-title"
    >
      <div className="focus-intro">
        <p className="eyebrow">Our current commercial focus</p>
        <h2 id="focus-title">
          Construction.
          <br />
          <span className="serif">Thoughtfully managed.</span>
        </h2>
        <p>
          Good projects depend on more than good intentions. Clear priorities,
          connected teams and considered decisions give a project direction.
        </p>
        <Link className="text-link" href="/project-management">
          Explore construction project management{" "}
          <span className="small-plus" aria-hidden="true">
            +
          </span>
        </Link>
      </div>
      <div className="service-list">
        <p className="list-caption">Areas to discuss for your project</p>
        {businessLines[0].services.map((service, i) => (
          <details key={service.name} className="service-row">
            <summary>
              <span className="row-number">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{service.name}</span>
              <span className="detail-toggle" aria-hidden="true">
                +
              </span>
            </summary>
            <p>
              {service.name === "Sustainability Considerations"
                ? "Discuss resource use, waste awareness and environmental considerations relevant to your project."
                : `Tell us where ${service.name.toLowerCase()} fits within your project. The consultation will establish the support required and whether it falls within Greensolve’s agreed scope.`}
            </p>
          </details>
        ))}
        <p className="scope-note">
          Specific services, responsibilities and deliverables are agreed
          following consultation.
        </p>
        {detailed && (
          <Link className="button button-green" href="/contact#enquiry">
            Tell us about your project
          </Link>
        )}
      </div>
    </section>
  );
}
