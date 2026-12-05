export default function SectionHeading({
  label,
  children,
  light = false,
}: {
  label: string;
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div className={`section-heading ${light ? "light" : ""}`}>
      <p className="eyebrow">
        <span className="line-mark" aria-hidden="true" />
        {label}
      </p>
      <h2>{children}</h2>
    </div>
  );
}
