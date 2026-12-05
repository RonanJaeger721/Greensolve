import SectionHeading from "./SectionHeading";
const principles = [
  [
    "Responsible development",
    "Consider the wider implications of development, alongside the practical needs of each project.",
  ],
  [
    "Environmental awareness",
    "Keep resource use and potential environmental harm part of the decision-making conversation.",
  ],
  [
    "Long-term value",
    "Look beyond immediate delivery towards durable, commercially meaningful outcomes.",
  ],
  [
    "Disciplined growth",
    "Build a strong foundation before introducing the next business line.",
  ],
];
export default function SustainabilityPrinciples() {
  return (
    <section className="principles section-space">
      <div className="wrap principles-layout">
        <SectionHeading label="A considered perspective" light>
          Development that
          <br />
          considers <span className="serif">tomorrow.</span>
        </SectionHeading>
        <div className="principles-list">
          {principles.map(([title, text], i) => (
            <article key={title}>
              <span className="principle-index">0{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <svg
        className="contours"
        viewBox="0 0 800 400"
        fill="none"
        aria-hidden="true"
      >
        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            d={`M-50 ${380 - i * 20} Q200 ${-80 + i * 12} 450 ${220 - i * 10} T900 ${80 + i * 16}`}
          />
        ))}
      </svg>
    </section>
  );
}
