import Link from "next/link";
export default function NotFound() {
  return (
    <section className="not-found wrap">
      <p className="eyebrow">Page not found</p>
      <h1>
        Let’s find
        <br />
        <span className="serif">the right path.</span>
      </h1>
      <p>
        This page is not available. Explore Greensolve’s current construction
        project management focus.
      </p>
      <Link className="button button-green" href="/">
        Return to Greensolve
      </Link>
    </section>
  );
}
