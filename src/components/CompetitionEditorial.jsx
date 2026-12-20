import "../styles/competition-editorial.css";

// The IT page uses the defaults. The HVAC page passes its own figures, so
// neither page shows the other industry's numbers.
const IT_METRICS = [
  [
    "3.62",
    "Average bidders per competed federal contract over $25,000",
    "All industries",
  ],
  [
    "3.09",
    "Average bidders per competed Computer Systems Design Services contract",
    "NAICS 541512",
  ],
  [
    "3.11",
    "Average bidders per competed Application Development contract",
    "PSC DA01",
  ],
];

const IT_NOTE = (
  <>
    HigherGov's FY2024 averages: bidders per competed solicitation, sole-source
    awards excluded. These are separate from Highmark's FY2025 and FY2026
    research on this page, which counts offers received per award from
    USAspending. Source:{" "}
    <a
      href="https://www.highergov.com/news/the-lowest-competition-federal-contracts-6063344/"
      target="_blank"
      rel="noreferrer"
    >
      HigherGov, December 31, 2024 ↗
    </a>
    .
  </>
);

export default function CompetitionEditorial({
  children,
  metrics = IT_METRICS,
  note = IT_NOTE,
}) {
  return (
    <section
      className="hm-competition-editorial"
      aria-label="Commercial potential and federal competition"
    >
      <div className="hm-competition-copy">{children}</div>
      <aside
        className="hm-competition-aside"
        aria-label="Historical bidding competition"
      >
        <div className="hm-intel-kicker">
          Federal market / Competitive intelligence
        </div>
        <h3>A closer look at the competition.</h3>
        {metrics.map(([value, label, code]) => (
          <div className="hm-competition-metric" key={label}>
            <span className="hm-competition-number">{value}</span>
            <span className="hm-competition-label">
              <em>{label}</em>
            </span>
            <span className="hm-competition-code">{code}</span>
          </div>
        ))}
        <p className="hm-competition-source">{note}</p>
      </aside>
    </section>
  );
}
