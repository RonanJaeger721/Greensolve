import Image from "next/image";
import Link from "next/link";
export default function Hero({
  title,
  subtitle,
  label,
  image = "/images/construction.webp",
  home = false,
}: {
  title: React.ReactNode;
  subtitle: string;
  label: string;
  image?: string;
  home?: boolean;
}) {
  return (
    <section
      className={`hero ${home ? "home-hero" : "inner-hero"}`}
      aria-label={label}
    >
      <Image
        src={image}
        alt={
          image.includes("architecture")
            ? "Sculptural concrete architecture, an illustrative reference"
            : "Construction structure, shown as illustrative stock photography"
        }
        fill
        priority
        sizes="100vw"
        className="hero-image"
      />
      <div className="hero-shade" />
      <div className="hero-content wrap">
        <p className="eyebrow hero-label">
          <span className="line-mark" aria-hidden="true" />
          {label}
        </p>
        <h1>{title}</h1>
        <div className="hero-bottom">
          <p className="hero-description">{subtitle}</p>
          <div className="hero-actions">
            <Link
              className="button button-lime"
              href={home ? "/project-management" : "/contact#enquiry"}
            >
              {home ? "Explore project management" : "Discuss your project"}
            </Link>
            {home && (
              <Link className="text-link light-link" href="/contact">
                Discuss your project
              </Link>
            )}
          </div>
        </div>
      </div>
      {home && (
        <div className="hero-side-note">
          <span className="crosshair" aria-hidden="true" />
          <span>
            Responsible thinking.
            <br />
            From the ground up.
          </span>
        </div>
      )}
      <div className="hero-foot wrap">
        <span>
          Sustainability <i>/</i> Project management <i>/</i> Responsible
          development
        </span>
        <a href="#introduction" className="scroll-cue">
          Scroll to explore <span aria-hidden="true">↓</span>
        </a>
      </div>
      <span className="photo-disclaimer">
        Illustrative photography · Not a Greensolve project
      </span>
    </section>
  );
}
