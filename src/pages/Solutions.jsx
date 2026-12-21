import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import InquiryDialog from "../components/InquiryDialog.jsx";
import "../styles/industries.css";
import "../styles/solutions.css";

// ---------------------------------------------------------------------------
// PAGE COPY. Edit the words here; the layout below doesn't need touching.
// A blank line inside a `body` string starts a new paragraph.
// `experience` must match one of the options in the inquiry form
// (components/InquiryDialog.jsx), so the form opens with it already chosen.
// ---------------------------------------------------------------------------
const INTRO = {
  title: "Where does your firm stand with federal work today?",
  sub: "The right starting point depends on your answer. Most firms fit one of these three.",
};

const PATHS = [
  {
    id: "first-award",
    title: "We haven't won federal work yet.",
    lead: "Your business has a commercial track record but no federal awards.",
    body: `Buyers need to be able to find you before anything else matters. We complete or correct your SAM.gov registration (registration is free), choose the NAICS and product codes that match how agencies buy your kind of work, and write a capability statement built around what you do, where you work and who you've done it for. If you're eligible for 8(a), WOSB, HUBZone or SDVOSB certification, we'll weigh whether it's worth pursuing in your market.

First awards usually come from smaller work. Federal purchases between the micro-purchase level and the simplified acquisition threshold are generally reserved for small businesses, and agencies buy a great deal in that range. Subcontracting is another way in. Large firms holding bigger federal contracts often must file small business subcontracting plans with goals they're expected to meet, which gives them a reason to bring you on. Either route builds the past performance your later proposals will be scored on.`,
    experience: "Exploring federal contracting",
  },
  {
    id: "win-rate",
    title: "We bid, but don't win enough.",
    lead: "You're registered, possibly certified and submitting bids, but awards are few or consistently small.",
    body: `We start with the public record. Federal award data shows what you bid on, which firm won and what the government paid. Where you're entitled to a debriefing, we help you request one in time and go through what the evaluators wrote.

The causes are usually specific and fixable. Some firms bid on nearly everything, which spreads proposal effort thin across requirements written with someone else in mind. Some first see an opportunity when the solicitation posts, after the agency has already done its market research. Many price from commercial rates instead of what the agency has paid before, or misprice the wage determination that sets labor costs on a service contract. We identify which of these apply to you and deal with those first.`,
    experience: "Registered or bidding, but underperforming",
  },
  {
    id: "growth",
    title: "We win, but want bigger contracts.",
    lead: "You have federal past performance and steady work, but larger contracts keep going to other firms.",
    body: `Evaluators judge past performance by how closely it matches the new work in size, scope and complexity, so a history of $200,000 jobs carries limited weight on a $3 million bid. Closing that gap takes planning. We look at which next contracts would build the record you need, and whether teaming, a joint venture or SBA's mentor-protégé program would let you compete for larger work alongside a firm that already has it.

We also track contracts in your trade coming up for recompete. Their end dates are in the public record, so you can prepare a year or more ahead. And we assess whether a GSA Schedule, a BPA or another existing contract vehicle is worth the effort, based on whether your buyers use it.`,
    experience: "Established contractor seeking growth",
  },
];

const HOW_IT_STARTS = {
  title: "How it starts",
  body: "Each engagement starts with a conversation and a snapshot of your federal market: which agencies buy your services in your region, how they buy them, and who has been winning that work and at what prices. For established firms in Nevada, Arizona, Southern California and Utah, that snapshot is free and arrives within three business days of our first conversation, before you decide anything. If federal work doesn't look like a good fit for your business right now, we'll tell you.",
  fee: "No retainer. Each pursuit is priced on its own: a fixed fee for the proposal work, and a success fee if you win. Because we win when you win.",
};

const PATH_BUTTON = "This sounds like us";
const CTA = {
  title: "Not sure which describes your firm?",
  text: "Tell us about your business, and we'll start with a free snapshot of your federal market.",
  button: "Start a conversation",
};
// ---------------------------------------------------------------------------

const paragraphs = (text) =>
  text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

export default function Solutions() {
  const inquiryRef = useRef(null);
  const startRef = useRef(null);
  const lastButton = useRef(null);

  useEffect(() => {
    document.title = "Solutions | Highmark Government Services";
  }, []);

  // Each path's button opens the inquiry form with its experience option
  // already selected; focus returns to whichever button opened it.
  function openFor(event, experience) {
    lastButton.current = event.currentTarget;
    inquiryRef.current.open({ experience });
  }

  return (
    <main className="industry-index solutions-page">
      <Navbar />

      <section className="industry-index-content">
        <div className="industry-index-heading">
          <div className="industry-eyebrow">
            <span className="industry-dot"></span>
            Solutions
          </div>

          <Link to="/" className="industry-close" aria-label="Return home">
            ×
          </Link>
        </div>

        <h1 className="industry-intro">
          <span>{INTRO.title}</span> <span>{INTRO.sub}</span>
        </h1>

        <ol className="solution-paths">
          {PATHS.map((path, i) => (
            <li className="solution-path" id={path.id} key={path.id}>
              <div className="solution-path-head">
                <span className="solution-num">
                  {String(i + 1).padStart(2, "0")}.
                </span>
                <h2>“{path.title}”</h2>
              </div>

              <div className="solution-path-body">
                <p className="solution-lead">{path.lead}</p>
                {paragraphs(path.body).map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
                <button
                  type="button"
                  className="solution-path-button"
                  aria-haspopup="dialog"
                  onClick={(e) => openFor(e, path.experience)}
                >
                  {PATH_BUTTON} <span aria-hidden="true">↗</span>
                </button>
              </div>
            </li>
          ))}
        </ol>

        <section className="solution-path solution-start">
          <div className="solution-path-head">
            <h2>{HOW_IT_STARTS.title}</h2>
          </div>
          <div className="solution-path-body">
            <p className="solution-lead">{HOW_IT_STARTS.body}</p>
            <p className="solution-lead">{HOW_IT_STARTS.fee}</p>
          </div>
        </section>

        <div className="industry-index-cta" id="inquiries">
          <div className="industry-cta-copy">
            <p className="industry-cta-title">{CTA.title}</p>
            <p className="industry-cta-text">{CTA.text}</p>
          </div>
          <button
            ref={startRef}
            type="button"
            className="button-cta filled_button footer-cta industry-cta-button"
            aria-haspopup="dialog"
            onClick={(e) => openFor(e, "")}
          >
            <span className="txt-box red">
              <span className="text-block-5">{CTA.button}</span>
            </span>
            <span className="arrow-box red">
              <img alt="" src="/images/b773f4789d1d.svg" width="25" height="25" />
            </span>
          </button>
          <InquiryDialog ref={inquiryRef} returnFocusRef={lastButton} />
        </div>
      </section>
    </main>
  );
}
