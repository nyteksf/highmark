import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar.jsx";
import InquiryDialog from "../components/InquiryDialog.jsx";
import { industries } from "../data/industries.js";

import "../styles/industries.css";

// One hard number per industry, shown under its name. Keys must match each
// industry's `id` in src/data/industries.js. Leave a key out to show no line.
//
// SOURCE NOT YET RECORDED: the firm counts (1,233 and 1,417), the IT
// bottom-half share (about 3%) and the HVAC median ($107,000) need their
// USAspending query written down in itMarket.js / hvacIntelligence.js, like
// the rest of the data, before launch. The offer figures in the last sentences
// are documented there (competition.medianOffers, threeOrFewerShare).
// The homepage IT/HVAC cards (components/Services.jsx) repeat the first
// sentence of each; update both together.
const STATS = {
  it: "1,233 small firms won set-aside IT services contracts in FY2025 and FY2026, and the bottom half of them shared about 3% of the money. Every one of them qualified for the set-aside, so the certification didn't separate them. And most competed IT awards drew three offers or fewer, so a well-prepared bid faces a small field.",
  hvac: "1,417 small firms won set-aside HVAC contracts in FY2025 and FY2026, and half of them won less than $107,000 across both years. The median competed HVAC award drew just three offers. These are small fields, where a well-prepared bid stands out.",
};

export default function Industries() {
  const [activeIndustry, setActiveIndustry] = useState(0);
  const inquiryRef = useRef(null);
  const startRef = useRef(null);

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

        {/* Compact inquiry prompt. Opens the same form as the footer, without
            the footer and its sculpture. The id lets the Inquiries nav link
            scroll here instead of leaving the page. */}
        <div className="industry-index-cta" id="inquiries">
          <div className="industry-cta-copy">
            <p className="industry-cta-title">Not sure where to begin?</p>
            <p className="industry-cta-text">
              Tell us about your business and where you'd like to take it.
            </p>
          </div>
          <button
            ref={startRef}
            type="button"
            className="button-cta filled_button footer-cta industry-cta-button"
            aria-haspopup="dialog"
            onClick={() => inquiryRef.current.open()}
          >
            <span className="txt-box red"><span className="text-block-5">Start a conversation</span></span>
            <span className="arrow-box red"><img alt="" src="/images/b773f4789d1d.svg" /></span>
          </button>
          <InquiryDialog ref={inquiryRef} returnFocusRef={startRef} />
        </div>
      </section>
    </main>
  );
}
