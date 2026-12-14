import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar.jsx";
import { industries } from "../data/industries.js";

import "../styles/industries.css";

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

                <span className="industry-name">{industry.name}</span>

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
