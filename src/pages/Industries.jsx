import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar.jsx";
import { industries } from "../data/industries.js";

import "../styles/industries.css";

// One hard number per industry, shown under its name. Keys must match each
// industry's `id` in src/data/industries.js. Leave a key out to show no line.
const STATS = {
  it: "106 firms won SDVOSB set-aside IT contracts in FY2025 and FY2026. The bottom half split less than 1% of the dollars.",
  hvac: "262 firms won SDVOSB set-aside HVAC contracts in FY2025 and FY2026. Half of them won less than $282,000.",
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
