import { useEffect, useState } from "react";
import "../styles/recent-awards.css";

// Real competed FY2025 and FY2026 IT services awards won by small businesses,
// where the winning firm or the work is in Southern California, Arizona or
// Nevada. $250K to $15M potential value (base plus all options), 1 to 5 offers,
// license and hardware resales left out, at most two awards per firm. Pulled
// from USAspending on Dec. 16, 2026. Titles are plain-language summaries of
// each award's description.
// The last field is each award's USAspending record ID. All 40 were matched
// on Dec. 19, 2026 by agency, firm and work locations, potential value
// (base plus all options, to the nearest $10K) and offers received.
// [agency, work, firm based in, work performed in, potential value ($M), set-aside, offers, USAspending ID]
const AWARDS = [
  ["Air Force", "Telecommunications services", "Henderson, NV", "Henderson, NV", 13.33, "Small business set-aside", 1, "CONT_AWD_FA821825FB006_9700_GS35F266GA_4732"],
  ["Defense Information Systems Agency", "Fiber optic cable installation at Pearl Harbor Naval Shipyard", "Las Vegas, NV", "Pearl Harbor, HI", 13.85, "8(a) competed", 2, "CONT_AWD_HC101926F0026_9700_47QTCB22D0553_4732"],
  ["Missile Defense Agency", "Palantir application development support", "San Diego, CA", "Huntsville, AL", 5.33, "Small business set-aside", 1, "CONT_AWD_HQ085726FE001_9700_GS35F034DA_4732"],
  ["Air Force", "Agentic AI platform", "San Diego, CA", "San Diego, CA", 4.53, "Open to all sizes", 1, "CONT_AWD_FA860426CB016_9700_-NONE-_-NONE-"],
  ["Veterans Affairs", "Police radio maintenance and support", "Laguna Hills, CA", "Aurora, CO", 3.67, "SDVOSB set-aside", 1, "CONT_AWD_36C25926F0160_3600_NNG15SD20B_8000"],
  ["Air Force", "Software development and AI support", "San Diego, CA", "Dayton, OH", 4.14, "Open to all sizes", 1, "CONT_AWD_FA860426CB022_9700_-NONE-_-NONE-"],
  ["Veterans Affairs", "Real-time location system for asset tracking", "Sterling, VA", "Long Beach, CA", 2.79, "SDVOSB set-aside", 2, "CONT_AWD_36C26226P0868_3600_-NONE-_-NONE-"],
  ["Justice", "Document management consulting and integration", "San Diego, CA", "La Jolla, CA", 1.84, "Small business set-aside", 4, "CONT_AWD_15JA0526F00000440_1501_NNG15SD00B_8000"],
  ["Veterans Affairs", "Ephesoft document capture support", "Delray Beach, FL", "Prescott, AZ", 2.79, "Open to all sizes", 1, "CONT_AWD_36C10B26F0017_3600_NNG15SC42B_8000"],
  ["Air Force", "Video teleconferencing system upgrades", "Annapolis, MD", "Tucson, AZ", 1.81, "Small business set-aside", 1, "CONT_AWD_FA487726F0241_9700_FA872626AB002_9700"],
  ["Veterans Affairs", "VA.gov family member program status tool", "Chula Vista, CA", "Washington, DC", 2.0, "SDVOSB set-aside", 2, "CONT_AWD_36C10B26N00060018_3600_36C10B21D0006_3600"],
  ["Smithsonian", "ServiceNow architecture, upgrades and development", "San Diego, CA", "San Diego, CA", 1.26, "Open to all sizes", 1, "CONT_AWD_33314526F00535902_3300_47QTCA21D002F_4732"],
  ["Veterans Affairs", "Clinical communication system support", "Leesburg, VA", "Prescott, AZ", 1.32, "Small business set-aside", 2, "CONT_AWD_36C26226P1011_3600_-NONE-_-NONE-"],
  ["Army", "Real property management system support", "Honolulu, HI", "Fort Irwin, CA", 1.03, "Open to all sizes", 1, "CONT_AWD_W9124B26PA004_9700_-NONE-_-NONE-"],
  ["Veterans Affairs", "Clinical surveillance software support", "Norfolk, NE", "Tucson, AZ", 1.21, "SDVOSB set-aside", 2, "CONT_AWD_36C10B26F0425_3600_NNG15SD37B_8000"],
  ["FEMA", "Conference room video system services", "Tempe, AZ", "Washington, DC", 0.63, "Open to all sizes", 5, "CONT_AWD_70FA3026C00000010_7022_-NONE-_-NONE-"],
  ["Veterans Affairs", "Surgical scheduling software support", "San Diego, CA", "Cleveland, OH", 0.95, "Small business set-aside", 2, "CONT_AWD_36C10B26F0019_3600_NNG15SD00B_8000"],
  ["Bureau of the Fiscal Service", "Oracle database support", "El Segundo, CA", "Washington, DC", 0.48, "Small business set-aside", 2, "CONT_AWD_20340926P00034_2036_-NONE-_-NONE-"],
  ["USCIS", "Backup and replication software support", "Oxnard, CA", "Camp Springs, MD", 0.47, "HUBZone set-aside", 4, "CONT_AWD_70SBUR26F00000119_7003_NNG15SD08B_8000"],
  ["Veterans Affairs", "Procedure scheduling software support", "Great Falls, VA", "San Diego, CA", 0.45, "SDVOSB set-aside", 4, "CONT_AWD_36C26226F0419_3600_NNG15SD34B_8000"],
  ["Air Force", "Network equipment support at Vandenberg", "Arvada, CO", "Lompoc, CA", 0.33, "Small business set-aside", 5, "CONT_AWD_FA461026F0132_9700_NNG15SC65B_8000"],
  ["Veterans Affairs", "Labor management software", "Edina, MN", "Long Beach, CA", 0.4, "Small business set-aside", 3, "CONT_AWD_36C26226F0430_3600_GS35F0408X_4732"],
  ["Labor", "Oracle database support for the Bureau of Labor Statistics", "El Segundo, CA", "Suitland, MD", 0.3, "Small business set-aside", 2, "CONT_AWD_1605TB26F00094_1605_NNG15SC69B_8000"],
  ["Veterans Affairs", "Chemotherapy management software", "Great Falls, VA", "Long Beach, CA", 0.26, "SDVOSB set-aside", 2, "CONT_AWD_36C26226F0325_3600_NNG15SD34B_8000"],
  ["Space Force", "Network cabling at Vandenberg Space Force Base", "Leesburg, VA", "Lompoc, CA", 4.09, "Small business set-aside", 3, "CONT_AWD_FA461025F0187_9700_NNG15SC70B_8000"],
  ["Veterans Affairs", "CHOIR software evaluation", "American Canyon, CA", "Phoenix, AZ", 12.79, "Small business set-aside", 3, "CONT_AWD_36C26225F0594_3600_47QTCA22D00B9_4732"],
  ["Air Force", "Pilot training device support", "Newport Beach, CA", "Randolph AFB, TX", 3.83, "Small business set-aside", 5, "CONT_AWD_FA300225P0012_9700_-NONE-_-NONE-"],
  ["Veterans Affairs", "Police radio systems", "Laguna Hills, CA", "Charleston, SC", 4.81, "SDVOSB set-aside", 1, "CONT_AWD_36C24725F0302_3600_NNG15SD20B_8000"],
  ["Navy", "Full-stack software engineers", "Cincinnati, OH", "San Diego, CA", 1.57, "Small business set-aside", 3, "CONT_AWD_N6600125F0060_9700_NNG15SD23B_8000"],
  ["Veterans Affairs", "Patient engagement platform services", "Reston, VA", "Los Angeles, CA", 2.89, "SDVOSB set-aside", 1, "CONT_AWD_36C26225F0502_3600_NNG15SD26B_8000"],
  ["Air Force", "Space sensing program workflow support", "Cincinnati, OH", "El Segundo, CA", 1.51, "Small business set-aside", 3, "CONT_AWD_FA881025FB001_9700_NNG15SD23B_8000"],
  ["Veterans Affairs", "Health applications task order", "Chula Vista, CA", "Chula Vista, CA", 2.7, "SDVOSB set-aside", 1, "CONT_AWD_36C10B25N00060017_3600_36C10B21D0006_3600"],
  ["Defense Information Systems Agency", "Space Force system integration support", "Aldie, VA", "El Segundo, CA", 1.43, "Small business set-aside", 4, "CONT_AWD_HC102825F6700_9700_HC102818D0036_9700"],
  ["Veterans Affairs", "RFID asset tracking for Northern Arizona VA", "Colorado Springs, CO", "Prescott, AZ", 1.61, "SDVOSB set-aside", 1, "CONT_AWD_36C10B25F0154_3600_NNG15SD41B_8000"],
  ["Indian Health Service", "Overhead paging system at Gallup Indian Medical Center", "Scottsdale, AZ", "Gallup, NM", 1.18, "Open to all sizes", 1, "CONT_AWD_75H71025P00223_7527_-NONE-_-NONE-"],
  ["Veterans Affairs", "Radiology AI", "Colorado Springs, CO", "Long Beach, CA", 1.18, "SDVOSB set-aside", 2, "CONT_AWD_36C10A25F0019_3600_NNG15SD27B_8000"],
  ["Defense Health Agency", "Data transfer service for Naval Medical Center San Diego", "Triangle, VA", "San Diego, CA", 0.89, "Open to all sizes", 1, "CONT_AWD_HT941025FE028_9700_47QTCA19D00L6_4732"],
  ["Customs and Border Protection", "Online privacy protection services", "Washington, DC", "Los Angeles, CA", 0.4, "Small business set-aside", 3, "CONT_AWD_70B06C25F00000686_7014_NNG15SD74B_8000"],
  ["Air Force", "Airfield lighting control software upgrade", "Signal Hill, CA", "Beale AFB, CA", 0.34, "Small business set-aside", 1, "CONT_AWD_FA468625P0010_9700_-NONE-_-NONE-"],
  ["State", "Data backup support for overseas posts", "Oxnard, CA", "Washington, DC", 0.34, "HUBZone set-aside", 1, "CONT_AWD_19AQMM25F1726_1900_NNG15SD08B_8000"],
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

  const [agency, work, firm, place, value, setAside, offers, recordId] = AWARDS[i];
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

        <a
          className="hm-awards-record"
          href={`https://www.usaspending.gov/award/${recordId}`}
          target="_blank"
          rel="noreferrer"
        >
          View the award record ↗
        </a>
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
        Arizona or Nevada, with a potential value of $250K to $15M and one to
        five offers received. Software license and hardware resales are
        excluded, and no firm appears more than twice. Because the list is
        limited to awards with five offers or fewer, it shows smaller
        competitive fields, not a random sample. Titles summarize each award's
        description. Source: USAspending, retrieved Dec. 16, 2026.
      </figcaption>
    </figure>
  );
}
