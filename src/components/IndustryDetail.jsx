import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { industries } from "../data/industries.js";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import IndustryIntelligence from "../components/IndustryIntelligence.jsx";
import NotFound from "./NotFound.jsx";
import "../styles/industries.css";
import "../styles/industry-visual-fixes.css";
import "../styles/industry-rhythm.css"; // keep last: settles spacing across the page

const marketFocus = {
  it: [
    "Enterprise IT & managed services",
    "Cybersecurity & systems integration",
    "Software & technology solutions",
  ],
  hvac: [
    "Commercial HVAC maintenance & repair",
    "Mechanical systems & building operations",
    "Equipment installation & modernization",
  ],
};

export default function IndustryDetail() {
  const { industry } = useParams();
  const data = industries.find((item) => item.id === industry);
  const other = industries.find((item) => item.id !== industry);
  useEffect(() => {
    document.title = `${data?.name ?? "Industry not found"} | Highmark Government Services`;
  }, [data]);
  if (!data) return <NotFound />;

  const scrollTarget =
    industry === "it" ? "industry-market-intelligence" : "inquiries";
  function scrollDown(event) {
    const target = document.getElementById(scrollTarget);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({
      block: "start",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  return (
    <main className="industry-detail">
      <Navbar />
      <section
        className="industry-detail-hero"
        style={{ backgroundImage: `url("${data.image}")` }}
        aria-labelledby="industry-title"
      >
        <div className="industry-detail-overlay" aria-hidden="true" />
        <div className="industry-detail-inner">
          <h1 id="industry-title" className="industry-detail-title">
            {data.name}
          </h1>
          <div className="industry-detail-bottom">
            <div className="industry-market-focus">
              <h2 className="industry-market-label">Federal market focus</h2>
              <ul>
                {marketFocus[industry].map((item) => (
                  <li className="industry-market-row" key={item}>
                    <span className="industry-market-dot" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div
              className="hm-industry-scroll-cue"
              style={{ cursor: "default" }}
            >
              <span className="hm-scroll-label">Scroll Down</span>
              <span className="hm-scroll-arrows" aria-hidden="true">
                <i />
                <i />
              </span>
            </div>
            <nav className="industry-switcher" aria-label="Explore industries">
              <Link
                to="/industries"
                className="industry-switcher-arrow"
                aria-label="All industries"
              >
                ↙
              </Link>
              <Link
                to={`/industries/${other.id}`}
                className="industry-switcher-next"
              >
                <span className="industry-switcher-name">{other.name}</span>
                <span className="industry-switcher-arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
            </nav>
          </div>
        </div>
      </section>
      <IndustryIntelligence
        key={industry}
        industry={industry}
        image={data.image}
      />
      <Footer />
    </main>
  );
}
