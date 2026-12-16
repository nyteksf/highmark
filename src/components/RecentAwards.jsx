import { useEffect, useState } from "react";
import "../styles/recent-awards.css";

// Real competed FY2025 and FY2026 IT services awards won by small businesses,
// where the winning firm or the work is in Southern California, Arizona or
// Nevada. $250K to $15M potential value (base plus all options), 1 to 5 offers,
// license and hardware resales left out, at most two awards per firm. Pulled
// from USAspending on Dec. 16, 2026. Titles are plain-language summaries of
// each award's description.
// [agency, work, firm based in, work performed in, potential value ($M), set-aside, offers]
const AWARDS = [
  ["Air Force", "Telecommunications services", "Henderson, NV", "Henderson, NV", 13.33, "Small business set-aside", 1],
  ["Defense Information Systems Agency", "Fiber optic cable installation at Pearl Harbor Naval Shipyard", "Las Vegas, NV", "Pearl Harbor, HI", 13.85, "8(a) competed", 2],
  ["Missile Defense Agency", "Palantir application development support", "San Diego, CA", "Huntsville, AL", 5.33, "Small business set-aside", 1],
  ["Air Force", "Agentic AI platform", "San Diego, CA", "San Diego, CA", 4.53, "Open to all sizes", 1],
  ["Veterans Affairs", "Police radio maintenance and support", "Laguna Hills, CA", "Aurora, CO", 3.67, "SDVOSB set-aside", 1],
  ["Air Force", "Software development and AI support", "San Diego, CA", "Dayton, OH", 4.14, "Open to all sizes", 1],
  ["Veterans Affairs", "Real-time location system for asset tracking", "Sterling, VA", "Long Beach, CA", 2.79, "SDVOSB set-aside", 2],
  ["Justice", "Document management consulting and integration", "San Diego, CA", "La Jolla, CA", 1.84, "Small business set-aside", 4],
  ["Veterans Affairs", "Ephesoft document capture support", "Delray Beach, FL", "Prescott, AZ", 2.79, "Open to all sizes", 1],
  ["Air Force", "Video teleconferencing system upgrades", "Annapolis, MD", "Tucson, AZ", 1.81, "Small business set-aside", 1],
  ["Veterans Affairs", "VA.gov family member program status tool", "Chula Vista, CA", "Washington, DC", 2.0, "SDVOSB set-aside", 2],
  ["Smithsonian", "ServiceNow architecture, upgrades and development", "San Diego, CA", "San Diego, CA", 1.26, "Open to all sizes", 1],
  ["Veterans Affairs", "Clinical communication system support", "Leesburg, VA", "Prescott, AZ", 1.32, "Small business set-aside", 2],
  ["Army", "Real property management system support", "Honolulu, HI", "Fort Irwin, CA", 1.03, "Open to all sizes", 1],
  ["Veterans Affairs", "Clinical surveillance software support", "Norfolk, NE", "Tucson, AZ", 1.21, "SDVOSB set-aside", 2],
  ["FEMA", "Conference room video system services", "Tempe, AZ", "Washington, DC", 0.63, "Open to all sizes", 5],
  ["Veterans Affairs", "Surgical scheduling software support", "San Diego, CA", "Cleveland, OH", 0.95, "Small business set-aside", 2],
  ["Bureau of the Fiscal Service", "Oracle database support", "El Segundo, CA", "Washington, DC", 0.48, "Small business set-aside", 2],
  ["USCIS", "Backup and replication software support", "Oxnard, CA", "Camp Springs, MD", 0.47, "HUBZone set-aside", 4],
  ["Veterans Affairs", "Procedure scheduling software support", "Great Falls, VA", "San Diego, CA", 0.45, "SDVOSB set-aside", 4],
  ["Air Force", "Network equipment support at Vandenberg", "Arvada, CO", "Lompoc, CA", 0.33, "Small business set-aside", 5],
  ["Veterans Affairs", "Labor management software", "Edina, MN", "Long Beach, CA", 0.4, "Small business set-aside", 3],
  ["Labor", "Oracle database support for the Bureau of Labor Statistics", "El Segundo, CA", "Suitland, MD", 0.3, "Small business set-aside", 2],
  ["Veterans Affairs", "Chemotherapy management software", "Great Falls, VA", "Long Beach, CA", 0.26, "SDVOSB set-aside", 2],
  ["Space Force", "Network cabling at Vandenberg Space Force Base", "Leesburg, VA", "Lompoc, CA", 4.09, "Small business set-aside", 3],
  ["Veterans Affairs", "CHOIR software evaluation", "American Canyon, CA", "Phoenix, AZ", 12.79, "Small business set-aside", 3],
  ["Air Force", "Pilot training device support", "Newport Beach, CA", "Randolph AFB, TX", 3.83, "Small business set-aside", 5],
  ["Veterans Affairs", "Police radio systems", "Laguna Hills, CA", "Charleston, SC", 4.81, "SDVOSB set-aside", 1],
  ["Navy", "Full-stack software engineers", "Cincinnati, OH", "San Diego, CA", 1.57, "Small business set-aside", 3],
  ["Veterans Affairs", "Patient engagement platform services", "Reston, VA", "Los Angeles, CA", 2.89, "SDVOSB set-aside", 1],
  ["Air Force", "Space sensing program workflow support", "Cincinnati, OH", "El Segundo, CA", 1.51, "Small business set-aside", 3],
  ["Veterans Affairs", "Health applications task order", "Chula Vista, CA", "Chula Vista, CA", 2.7, "SDVOSB set-aside", 1],
  ["Defense Information Systems Agency", "Space Force system integration support", "Aldie, VA", "El Segundo, CA", 1.43, "Small business set-aside", 4],
  ["Veterans Affairs", "RFID asset tracking for Northern Arizona VA", "Colorado Springs, CO", "Prescott, AZ", 1.61, "SDVOSB set-aside", 1],
  ["Indian Health Service", "Overhead paging system at Gallup Indian Medical Center", "Scottsdale, AZ", "Gallup, NM", 1.18, "Open to all sizes", 1],
  ["Veterans Affairs", "Radiology AI", "Colorado Springs, CO", "Long Beach, CA", 1.18, "SDVOSB set-aside", 2],
  ["Defense Health Agency", "Data transfer service for Naval Medical Center San Diego", "Triangle, VA", "San Diego, CA", 0.89, "Open to all sizes", 1],
  ["Customs and Border Protection", "Online privacy protection services", "Washington, DC", "Los Angeles, CA", 0.4, "Small business set-aside", 3],
  ["Air Force", "Airfield lighting control software upgrade", "Signal Hill, CA", "Beale AFB, CA", 0.34, "Small business set-aside", 1],
  ["State", "Data backup support for overseas posts", "Oxnard, CA", "Washington, DC", 0.34, "HUBZone set-aside", 1],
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

  const [agency, work, firm, place, value, setAside, offers] = AWARDS[i];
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
          Recent Southwest IT awards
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
        <span className="hm-awards-place">
          {firm === place ? (
            <>Firm and work in {firm}</>
          ) : (
            <>
              Firm based in {firm}
              <br />
              Work performed in {place}
            </>
          )}
        </span>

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
            const [a, w, , , v, , o] = AWARDS[n];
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
        Competed FY2025 and FY2026 federal IT services awards won by small
        businesses where the firm or the work is in Southern California,
        Arizona or Nevada. Source: USAspending, retrieved Dec. 16, 2026.
      </figcaption>
    </figure>
  );
}
