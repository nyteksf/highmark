import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar.jsx";
import { industries } from "../data/industries.js";

import "../styles/industries.css";

// One hard number per industry, shown under its name. Keys must match each
// industry's `id` in src/data/industries.js. Leave a key out to show no line.
const STATS = {
  it: "136 firms won SDVOSB set-aside IT services contracts in FY2025 and FY2026. Five took more than half the money, and the bottom half shared about 2%. For a veteran-owned firm, qualifying isn't the hard part. Getting out of that bottom half is, and that comes down to preparation, not certification.",
  hvac: "262 firms won SDVOSB set-aside HVAC contracts in FY2025 and FY2026, and half of them won less than $282,000 across both years. Half the certified firms you'd be up against are winning very little. A firm that shows up prepared is competing against far fewer serious bidders than the numbers suggest.",
};

export default function Industries() {
  const [activeIndustry, setActiveIndustry] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Industries | Highmark Government Services";
  }, []);

  return (
    <main className="industry-index">
      <Navbar />

      <section className="industry-index-content">
        <div className="industry-index-heading">
          <div className="industry-eyebrow">
            <span className="industry-dot"></span>
            Industries
          </div>

          <Link to="/" className="industry-close" aria-label="Return home">
            ×
          </Link>
        </div>

        <p className="industry-intro">
          <span>Federal contracts go to the firms that know how their own market buys.</span>{" "}
          <span>Highmark works in two: information technology, and HVAC &amp; mechanical.</span>
        </p>

        <div className="industry-index-grid">
          <div className="industry-image-stage">
            {industries.map((industry, index) => (
              <img
                key={industry.id}
                src={industry.image}
                alt={industry.id}
                className={`industry-preview ${
                  activeIndustry === index ? "active" : ""
                }`}
              />
            ))}
          </div>

          <div className="industry-list">
            {industries.map((industry, index) => (
              <Link
                key={industry.id}
                to={`/industries/${industry.id}`}
                className={`industry-list-link ${
                  activeIndustry === index ? "active" : ""
                }`}
                onMouseEnter={() => setActiveIndustry(index)}
                onFocus={() => setActiveIndustry(index)}
              >
                <span className="industry-number">{industry.number}</span>

                <span className="industry-text">
                  <span className="industry-name">{industry.name}</span>
                  {STATS[industry.id] && (
                    <span className="industry-stat">{STATS[industry.id]}</span>
                  )}
                </span>

                <span className="industry-arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
