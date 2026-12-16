import { useEffect, useState } from "react";
import "../styles/recent-awards.css";

// Real competed FY2026 IT services awards to small businesses, $250K to $10M
// potential value, pulled from USAspending on Dec. 16, 2026. Titles are plain-
// language summaries of each award's description. Value = base plus all options.
// [agency, work, place of performance, potential value ($M), set-aside, offers]
const AWARDS = [
  ["Veterans Affairs", "Real-time location system for asset tracking", "Long Beach, CA", 2.79, "SDVOSB set-aside", 2],
  ["Defense Logistics Agency", "Endpoint security program support", "Fort Belvoir, VA", 4.49, "Open to all sizes", 1],
  ["Agriculture", "Enterprise application platform services", "Silver Spring, MD", 5.64, "Open to all sizes", 1],
  ["Defense Logistics Agency", "Warehouse management system development", "New Cumberland, PA", 4.21, "Open to all sizes", 1],
  ["Internal Revenue Service", "Tax calculation software as a service", "Lanham, MD", 8.87, "8(a) competed", 1],
  ["Health and Human Services", "Human capital management system hosting", "Washington, DC", 9.75, "Small business set-aside", 1],
  ["Labor", "Go.gov implementation support", "Luray, VA", 4.41, "Small business set-aside", 1],
  ["Treasury", "Salesforce technical architect services", "San Francisco, CA", 0.41, "Small business set-aside", 1],
  ["USCIS", "Enterprise network monitoring", "Camp Springs, MD", 3.66, "SDVOSB set-aside", 1],
  ["Army", "Installation geospatial platform support", "Honolulu, HI", 9.18, "WOSB set-aside", 2],
  ["Washington Headquarters Services", "Business intelligence and analytics support", "Fort Belvoir, VA", 7.41, "Small business set-aside", 1],
  ["Air Force", "Video teleconferencing system upgrades", "Tucson, AZ", 1.81, "Small business set-aside", 1],
  ["Immigration and Customs Enforcement", "Customer identity and access management support", "Sterling, VA", 1.97, "WOSB set-aside", 1],
  ["NOAA", "Nautical chart GIS software development", "Silver Spring, MD", 4.24, "Small business set-aside", 2],
  ["Air Force", "Base telecommunications IT support", "Travis AFB, CA", 6.7, "Small business set-aside", 3],
  ["NOAA", "Office of Coast Survey IT support", "Silver Spring, MD", 4.44, "WOSB set-aside", 3],
  ["State", "TalentMap application sustainment and modernization", "Washington, DC", 2.12, "Open to all sizes", 1],
  ["Defense Information Systems Agency", "Tier II help desk support", "Fort Meade, MD", 5.64, "Small business set-aside", 1],
  ["Coast Guard", "Power Platform modernization and data migration", "Washington, DC", 1.96, "Open to all sizes", 1],
  ["Army", "Real property management system support", "Fort Irwin, CA", 1.03, "Open to all sizes", 1],
  ["National Labor Relations Board", "Mission systems operations and maintenance", "Washington, DC", 9.62, "8(a) competed", 1],
  ["Consumer Product Safety Commission", "IT help desk services", "Bethesda, MD", 4.04, "WOSB set-aside", 2],
  ["Nuclear Regulatory Commission", "FedPass operations and maintenance", "Rockville, MD", 4.99, "Open to all sizes", 3],
  ["Veterans Affairs", "Clinical communication system support", "Prescott, AZ", 1.32, "Small business set-aside", 2],
  ["Securities and Exchange Commission", "EDGAR financial management system support", "Washington, DC", 6.04, "Small business set-aside", 1],
  ["Federal Communications Commission", "Broadband data platform management and support", "Leesburg, VA", 1.11, "Small business set-aside", 1],
  ["Education", "Acquisition transformation study and pilot", "Arlington, VA", 8.91, "Small business set-aside", 2],
  ["Justice", "Document management consulting and integration", "La Jolla, CA", 1.84, "Small business set-aside", 4],
  ["Education", "Application management and support", "Washington, DC", 3.02, "Small business set-aside", 3],
  ["Federal Aviation Administration", "IT strategy and performance services", "McLean, VA", 7.29, "Small business set-aside", 2],
  ["HRSA", "Fraud detection platform data engineering", "Rockville, MD", 3.75, "Small business set-aside", 2],
  ["Veterans Affairs", "Clinical surveillance software support", "Tucson, AZ", 1.21, "SDVOSB set-aside", 2],
  ["Energy", "Cybersecurity support", "Washington Navy Yard, DC", 3.01, "Small business set-aside", 4],
  ["Bureau of Engraving and Printing", "Enterprise data catalog implementation and support", "Washington, DC", 1.15, "Small business set-aside", 1],
  ["CDC", "HIV/AIDS reporting system support", "Atlanta, GA", 9.57, "Small business set-aside", 1],
  ["Smithsonian", "ServiceNow architecture, upgrades and development", "San Diego, CA", 1.26, "Open to all sizes", 1],
  ["Justice", "Digital identity and access management", "Falls Church, VA", 9.86, "Small business set-aside", 2],
  ["Agriculture", "Agricultural risk management system modernization", "Anchorage, AK", 2.36, "Small business set-aside", 5],
  ["NHTSA", "Fuel economy program IT support", "Washington, DC", 2.85, "8(a) competed", 5],
  ["Federal Trade Commission", "Cloud data platform support", "Washington, DC", 3.52, "SDVOSB set-aside", 3],
];

const CYCLE_MS = 4500;
const money = (m) =>
  m >= 1 ? `$${m.toFixed(m >= 10 ? 1 : 2)}M` : `$${Math.round(m * 1000)}K`;
const pad = (n) => String(n).padStart(2, "0");

export default function RecentAwards() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  // One timer per card, so stepping with the arrows restarts the countdown.
  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setI((n) => (n + 1) % AWARDS.length), CYCLE_MS);
    return () => clearTimeout(id);
  }, [i, paused]);

  const step = (d) => setI((n) => (n + d + AWARDS.length) % AWARDS.length);
  function onKey(e) {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      e.stopPropagation();
      step(e.key === "ArrowRight" ? 1 : -1);
    }
  }

  const [agency, work, place, value, setAside, offers] = AWARDS[i];
  const next = [1, 2].map((k) => (i + k) % AWARDS.length);

  return (
    <figure
      className="hm-awards"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={onKey}
    >
      <div className="hm-awards-head">
        <span className="hm-awards-kicker">
          <span className="hm-awards-dot" aria-hidden="true" />
          Recent awards to small IT firms
        </span>
        <div className="hm-awards-nav">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous award"
          >
            ←
          </button>
          <span className="hm-awards-count">
            {pad(i + 1)} / {pad(AWARDS.length)}
          </span>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next award"
          >
            →
          </button>
        </div>
      </div>

      <div className="hm-awards-card" aria-live="polite" key={i}>
        <span className="hm-awards-agency">{agency}</span>
        <strong className="hm-awards-work">{work}</strong>
        <span className="hm-awards-place">{place}</span>

        <dl className="hm-awards-facts">
          <div>
            <dt>Potential value</dt>
            <dd>{money(value)}</dd>
          </div>
          <div>
            <dt>Offers received</dt>
            <dd>
              {offers}
              <span className="hm-awards-meter" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((n) => (
                  <i key={n} className={n <= offers ? "is-on" : ""} />
                ))}
              </span>
            </dd>
          </div>
        </dl>

        {setAside && <span className="hm-awards-tag">{setAside}</span>}
      </div>

      <span
        className={`hm-awards-progress${paused ? " is-paused" : ""}`}
        key={`p${i}`}
        aria-hidden="true"
      />

      <div className="hm-awards-next">
        <span className="hm-awards-next-label">Up next</span>
        <ul>
          {next.map((n) => {
            const [a, w, , v, , o] = AWARDS[n];
            return (
              <li key={n}>
                <button
                  type="button"
                  onClick={() => setI(n)}
                  aria-label={`Show award: ${a}, ${w}`}
                >
                  <span>{a}</span>
                  <span>
                    {money(v)} · {o} {o === 1 ? "offer" : "offers"}
                    <span className="hm-awards-next-arrow" aria-hidden="true">
                      →
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <figcaption>
        Competed FY2026 federal IT services awards won by small businesses.
        Source: USAspending, retrieved Dec. 16, 2026.
      </figcaption>
    </figure>
  );
}
