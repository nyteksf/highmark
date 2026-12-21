import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import "../styles/industries.css";
import "../styles/solutions.css";
import "../styles/privacy.css";

// ---------------------------------------------------------------------------
// PAGE COPY. Edit the words here; the layout below doesn't need touching.
// A blank line inside a `body` string starts a new paragraph.
// Update UPDATED whenever the policy changes.
// ---------------------------------------------------------------------------
const UPDATED = "December 21, 2026";
const CONTACT = "joe@highmarkservice.com";

const SECTIONS = [
  {
    title: "What we collect",
    body: `When you send an inquiry, we receive what you enter: your name, company, business email, industry, federal contracting experience, and anything you write about your goals. If you email us, we receive what's in the email.

We also count visits to this site: which pages were viewed, the site that sent you here, and general device and country information. This uses no cookies and doesn't identify you.`,
  },
  {
    title: "How we use it",
    body: `We use your information to answer your inquiry, prepare your market snapshot, and talk with you about working together. We don't sell it, rent it, or share it for anyone's advertising.`,
  },
  {
    title: "Who else handles it",
    body: `Web3Forms delivers inquiry form submissions to our email. Vercel hosts this site and provides the visit counts. Each handles the information only to provide that service.

We may also disclose information when the law requires it.`,
  },
  {
    title: "How long we keep it",
    body: `We keep your information as long as it's useful for our conversation or our work together. Ask, and we'll delete it.`,
  },
  {
    title: "Your choices",
    body: `To see, correct, or delete the information we hold about you, or to stop hearing from us, email us at the address below.

We don't track you across other websites, so a browser's "Do Not Track" setting changes nothing here.`,
    contact: true,
  },
  {
    title: "Changes",
    body: `If this policy changes, we'll update this page and the date at the top.`,
  },
];

const paragraphs = (text) => text.split(/\n\s*\n/);

export default function Privacy() {
  useEffect(() => {
    document.title = "Privacy | Highmark Government Services";
  }, []);

  return (
    <main className="industry-index solutions-page privacy-page">
      <Navbar />

      <section className="industry-index-content">
        <div className="industry-index-heading">
          <div className="industry-eyebrow">
            <span className="industry-dot"></span>
            Privacy
          </div>

          <Link to="/" className="industry-close" aria-label="Return home">
            ×
          </Link>
        </div>

        <h1 className="industry-intro">
          <span>What happens to the information you send us.</span>{" "}
          <span>Last updated {UPDATED}.</span>
        </h1>

        <ol className="solution-paths">
          {SECTIONS.map((section, i) => (
            <li className="solution-path" key={section.title}>
              <div className="solution-path-head">
                <span className="solution-num">
                  {String(i + 1).padStart(2, "0")}.
                </span>
                <h2>{section.title}</h2>
              </div>

              <div className="solution-path-body">
                {paragraphs(section.body).map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
                {section.contact && (
                  <p>
                    <a className="privacy-contact" href={`mailto:${CONTACT}`}>
                      {CONTACT}
                    </a>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
