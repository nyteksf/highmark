import "../styles/competition-editorial.css";

export default function CompetitionEditorial({ children }) {
  return (
    <section
      className="hm-competition-editorial"
      aria-label="Commercial potential and federal IT competition"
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
        {[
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
        ].map(([value, label, code]) => (
          <div className="hm-competition-metric" key={code}>
            <span className="hm-competition-number">{value}</span>
            <span className="hm-competition-label">
              <em>{label}</em>
            </span>
            <span className="hm-competition-code">{code}</span>
          </div>
        ))}
        <p className="hm-competition-source">
          FY2024 average bidders per solicitation; sole-source awards excluded.{" "}
          Source:{" "}
          <a
            href="https://www.highergov.com/news/the-lowest-competition-federal-contracts-6063344/"
            target="_blank"
            rel="noreferrer"
          >
            HigherGov, December 31, 2024 ↗
          </a>
          .
        </p>
      </aside>
    </section>
  );
}
