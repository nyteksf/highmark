import { itIntelligence as d } from "../data/industryIntelligence.js";
import CompetitionEditorial from "./CompetitionEditorial";
import { useRef, useState, useId } from "react";
import "../styles/industry-intelligence.css";

const money = (m, digits = 1) => `$${(m / 1000).toFixed(digits)}B`;
const change = (a, b) =>
  `${a >= b ? "+" : ""}${((a / b - 1) * 100).toFixed(1)}%`;
const latest = d.annual.at(-1).amount;
const prior = d.annual.at(-2).amount;
const cyber = d.cyber.at(-1).amount;
const slides = [
  {
    title: "The advantage of timing.",
    label: "Annual investment",
    metric: money(latest),
    caption: "FY2027 proposed civilian IT spending",
    source: "Chart 5-2",
    rows: d.annual.slice(-5).map((x) => [String(x.year), x.amount]),
    overview:
      "Across these five years, civilian federal IT investment has remained substantial (as demonstrated), with the proposed FY2027 budget exceeding $75 billion. Having said that, what would it be like if you were to begin looking at that investment in the context of the business you have already built, the expertise you have already developed and the competitive advantages you have already earned? Meanwhile, fortunately or unfortunately, a big budget signals a lot of potential demand, not guaranteed contract opportunities. There's a right way and a wrong way to approach bidding in this field, and there's not often much room separating the two. Moreover, as you may already know, certifications alone do not cause the contracts to come flooding in. With those details kept firmly in mind, federal contracting when done right is not necessarily something intuitive in its function or form. And perhaps one needn't spend years discovering through trial and error what could otherwise be learned and put to work for one's business considerably sooner, with the right expertise at one's disposal.",
    focus:
      "Give your next bidding cycle a head start. We identify the pursuits that deserve your resources and bring them to your attention, along with handling marketing your business and its capabilities to only the right people for the job, before committing time, energy and money to a proposal. Highmark evaluates agency acquisition forecasts, historical awards and solicitation requirements against your capabilities to help you make those decisions, and to do so accurately and deliberately.",
    scope:
      "Civilian IT budget series, FY2017–2027. Nominal dollars; FY2027 is proposed. Excludes military IT. Not contract obligations.",
  },
  {
    title: "The advantage of focus.",
    label: "Agency priorities",
    metric: money(d.agencies.slice(0, 3).reduce((a, x) => a + x[1], 0)),
    caption:
      "FY2027 proposed IT spending at the three largest civilian agencies",
    source: "Table 5-4",
    rows: d.agencies.slice(0, 6),
    overview:
      "Our research shows Veterans Affairs (VA), Homeland Security and Health and Human Services account for approximately 44% of proposed FY2027 civilian IT investment. Many make the mistake of not realizing the largest budgets establish only the scale of the marketplace, not the best buyers for your business within it. We know to look beyond sum totals when doing market research, and begin instead to identify which agencies actually purchase what your company provides, at the right price range, and often enough to be worthwhile compared to elsewhere. That is where a more commercially focused strategy begins.",
    focus:
      "Direct your business development resources toward a more focused business pipeline, rather than asking your team to search everywhere, especially arguably inefficiently at best, and just plain incorrectly at worst. Highmark evaluates buying patterns, programs and acquisition channels against your capabilities, along with securing the right handshakes to ensure your company will be known come bidding time.",
    scope:
      "Estimated civilian agency IT spending for FY2027. Includes spending that may never become a commercial procurement.",
  },
  {
    title: "The advantage of specialization.",
    label: "Cybersecurity",
    metric: money(cyber, 2),
    caption: "FY2027 estimated civilian cybersecurity spending",
    source: "Tables 5-5 and 5-6",
    rows: d.cyberFunctions,
    overview: `Civilian cybersecurity funding is ${change(cyber, d.cyber[1].amount)} against the FY2026 figure. Protect and Detect are the largest reported framework functions among civilian CFO Act agencies. Notice where those priorities intersect with expertise your team already possesses. Even within a category with lower proposed funding, a well-qualified pursuit can be more commercially relevant than the overall direction of spending.`,
    focus:
      "Put your existing technical expertise to work in a more focused federal pursuit strategy right now, today. Highmark evaluates security requirements against your qualifications, capacity and solicitation terms to surface and identify those pursuits most worth your resources.",
    scope:
      "Headline: all reporting civilian agencies (Table 5-5). Bars: FY2027 civilian CFO Act agencies only, NIST functions (Table 5-6). Do not add cyber totals to IT totals.",
  },
];
function Bars({ rows }) {
  const max = Math.max(...rows.map((r) => r[1]));
  return (
    <div className="hm-intel-bars">
      {rows.map(([name, value]) => (
        <div key={name} className="hm-intel-bar">
          <div>
            <span>{name}</span>
            <strong>{money(value, 2)}</strong>
          </div>
          <span className="hm-intel-track" aria-hidden="true">
            <span style={{ width: `${(value / max) * 100}%` }} />
          </span>
        </div>
      ))}
    </div>
  );
}
function OpportunitySlide({ slide, index, image }) {
  const [tab, setTab] = useState(0);
  const id = useId();
  const tabs = ["Market data", "Commercial context", "Highmark approach"];
  function keys(e, i) {
    let n;
    if (e.key === "ArrowRight") n = (i + 1) % 3;
    else if (e.key === "ArrowLeft") n = (i + 2) % 3;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = 2;
    else return;
    e.preventDefault();
    e.stopPropagation();
    setTab(n);
    document.getElementById(`${id}-tab-${n}`)?.focus();
  }
  return (
    <article className="hm-intel-slide" aria-label={slide.label}>
      <div
        className="hm-intel-photo"
        style={{
          backgroundImage:
            index === 0 && image
              ? `linear-gradient(0deg,rgba(0,0,0,.9),rgba(0,0,0,.3)),url("${image}")`
              : undefined,
        }}
      >
        <span className="hm-intel-index">
          0{index + 1}. / {slide.label}
        </span>
        <div>
          <h3>{slide.title}</h3>
          <div className="hm-intel-big">{slide.metric}</div>
          <p>{slide.caption}</p>
        </div>
      </div>
      <div className="hm-intel-info">
        <div
          className="hm-intel-tabs"
          role="tablist"
          aria-label={`${slide.label} information`}
        >
          {tabs.map((name, i) => (
            <button
              type="button"
              key={name}
              id={`${id}-tab-${i}`}
              role="tab"
              aria-selected={tab === i}
              aria-controls={`${id}-panel`}
              tabIndex={tab === i ? 0 : -1}
              onClick={() => setTab(i)}
              onKeyDown={(e) => keys(e, i)}
            >
              {name}
            </button>
          ))}
        </div>
        <div
          id={`${id}-panel`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${tab}`}
          tabIndex={0}
          className="hm-intel-panel"
        >
          {tab === 0 ? (
            <>
              <Bars rows={slide.rows} />
              <p className="hm-intel-data-context">{slide.overview}</p>
            </>
          ) : (
            <>
              <h4>{tabs[tab]}</h4>
              <p>{tab === 1 ? slide.overview : slide.focus}</p>
            </>
          )}
        </div>
        <div className="hm-intel-source">
          <p>{slide.scope}</p>
          <a href={d.source} target="_blank" rel="noreferrer">
            OMB FY2027 · {slide.source} ↗
          </a>
        </div>
      </div>
    </article>
  );
}
export default function IndustryIntelligence({ industry, image }) {
  const track = useRef(null);
  const [active, setActive] = useState(0);
  if (industry !== "it") return null;
  function move(i) {
    const el = track.current;
    const child = el?.children[i];
    if (!child) return;
    el.scrollTo({
      left: child.offsetLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  function sync() {
    const el = track.current;
    if (!el) return;
    if (el.scrollWidth - el.clientWidth - el.scrollLeft < 3) {
      setActive(slides.length - 1);
      return;
    }
    const distances = Array.from(el.children).map((c) =>
      Math.abs(c.offsetLeft - el.scrollLeft),
    );
    setActive(distances.indexOf(Math.min(...distances)));
  }
  return (
    <>
      <section
        id="industry-market-intelligence"
        className="hm-intel-overview"
        aria-labelledby="hm-intel-title"
      >
        <div className="hm-intel-kicker">01. / Federal market intelligence</div>
        <h2 id="hm-intel-title">
          Your next major customer
          <br />
          may not be another business.
        </h2>
        <div className="hm-intel-intro">
          <p>
            And as you are looking at the figures below, see if you can't
            consider with us just how much of the federal marketplace, its
            protocols and its procedures your company may have actively
            explored, and how much may have seemed beyond your reach...
          </p>
          <p className="hm-intel-pivot">
            <small>...</small>Until a moment just like this.
          </p>
        </div>
        <div className="hm-intel-stat-grid">
          <div>
            <strong>{money(latest)}</strong>
            <p>FY2027 proposed civilian IT investment</p>
            <p className="hm-intel-meaning">
              As you continue to grasp the depth of this market, allow yourself
              to begin to visualize just how much of the above $75.7B investment
              figure may ultimately be directed toward the very services your
              business is already providing, right now. You may not need a new
              line of commercial business. You may find that what you are
              needing is another, new and perhaps larger market for the business
              you have.
            </p>
            <p className="hm-intel-meaning">
              Or perhaps you may be finding that you need to get in front of the
              right buyers within the right corners of the federal marketplace.
              Either way, we've got you covered.
            </p>
          </div>
          <div>
            <strong>{change(latest, prior)}</strong>
            <p>Change from FY2026 budget figure</p>
            <p className="hm-intel-meaning">
              Preparation in govcon is smart work. Given the FY2027 budget's
              proposed 11.4% increase, Highmark tracks agency acquisition plans
              well before related solicitations post. By the time a given
              solicitation goes public, the window to get in front of it has
              usually closed, and plenty of firms have learned that the hard
              way.
            </p>
          </div>

          <div>
            <strong>{money(cyber, 2)}</strong>
            <p>FY2027 estimated civilian cybersecurity spending</p>

            <p className="hm-intel-meaning">
              Something particularly attractive about cybersecurity is the
              enduring nature of the need itself. The federal government's
              responsibility to protect its systems does not simply expire when
              a contract does.
            </p>

            <p className="hm-intel-meaning">
              And as you continue considering the implications of that
              distinction, perhaps you'll also be able to find there's
              considerable value in developing a federal portfolio around
              requirements that persist, evolve and predictably return to the
              marketplace.
            </p>
          </div>
        </div>

        <CompetitionEditorial>
          <p className="hm-intel-meaning">
            Sometimes it isn't until one begins looking at figures of this
            magnitude... perhaps just like right now... here... with us... that
            one really begins to appreciate what earning even a remarkably tiny
            fraction of $75.7 billion dollars could mean to one's own business
            and bottom line. It's no exaggeration that even a sliver of a thin
            slice of the Federal IT marketplace could represent a life-changing
            amount of revenue for most small businesses.
          </p>
          <p className="hm-intel-meaning">
            And knowing that billions of dollars in certain opportunities are
            reserved exclusively for qualifying small businesses, one might find
            it easy to begin to appreciate the potential strategic value of an
            8(a), WOSB, HUBZone or SDVOSB certification when put to use properly
            within the aforementioned right sectors, and moreover, when marketed
            in the correct ways.
          </p>
          <p className="hm-intel-meaning">
            Perhaps, in light of what you're discovering here, the question
            becomes not whether your business could compete in the federal
            marketplace, but rather where, when, how and against whom it would
            be most advantageous for you to compete.
          </p>
          <p className="hm-intel-meaning">
            This may be accomplished simply by finding and securing a position
            for your business within the right multiple-award contract vehicle,
            where a limited pool of eligible competitors and recurring
            task-order opportunities could, over time, become the foundation of
            an entirely new revenue stream.
          </p>
          <p className="hm-intel-meaning">
            Or perhaps what we discover together calls for a different strategy
            entirely.
          </p>
          <p className="hm-intel-meaning">
            Either way, and with that kept in mind... on top of locating niches
            with ideally many quarterly chances to win, something particularly
            attractive is just how remarkably small the field of competition can
            be. According to HigherGov's analysis of FY2024 federal contracts
            valued above $25,000, excluding sole-source awards, the average
            solicitation attracted just 3.62 bidders. In computer systems design
            and application development, that average was even lower, at 3.09
            and 3.11 bidders per solicitation, respectively. Furthermore, a
            great many "low-hanging fruit" contracts incurred just two or one,
            or even had no bidders! And that reality infers a little under a
            33.3% chance of winning at worst on average.
          </p>
          <p className="hm-intel-meaning">
            As you are becoming more and more able to realize what knowing just
            where and how to find opportunities like these could mean for your
            business the more and more you allow yourself to keep imagining a
            brighter, more lucrative future waiting in government contracting, I
            invite you to start to recognize... this is precisely the kind of
            intelligence Highmark exists to organize and put to work for your
            own organization's benefit.
          </p>
        </CompetitionEditorial>

        <div className="hm-intel-capture-context">
          <p>
            Imagine this: How differently might your next bid proposal be
            received when the people evaluating it already understand what your
            company is capable of, and have started to trust the expertise being
            brought to the table?
          </p>
          <p>
            Put simply, your bid proposal should never be the government's first
            introduction to your business. It should be the continuation of a
            fruitful conversation and process that began months earlier.
          </p>
        </div>
        <div className="hm-intel-history">
          <h3>
            While you have been building your business, another marketplace has
            been developing alongside it in parallel.
          </h3>

          <p className="hm-intel-chart-context">
            Put the past decade in visual perspective below. While your business
            has been developing its capabilities, civilian federal IT investment
            has grown substantially in nominal terms. There is value afoot in
            exploring not only where this established marketplace intersects
            with your ambitions today, but also where it seems to be heading
            statistically, year after year, for the foreseeable future...
          </p>

          <p className="hm-intel-chart-context">
            And this marketplace is continuing to moving forward... right now...
            with or without your bids. What, then, might someone in your shoes
            realistically stand to lose by exploring their possibilities... in a
            case just like this? Likely remarkably little in comparison to what
            one may stand to gain.
          </p>

          <p className="hm-intel-chart-context">And this is important.</p>

          <div
            className="hm-intel-chart"
            aria-label="Civilian IT spending, billions of dollars"
          >
            {d.annual.map(({ year, amount }) => (
              <div
                className={`hm-intel-column ${year === 2027 ? "proposed" : ""}`}
                key={year}
              >
                <strong>{money(amount)}</strong>
                <span
                  className="hm-intel-column-bar"
                  style={{ height: `${(amount / 80000) * 100}%` }}
                />
                <span>{year}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hm-intel-history-close">
          <strong>{change(latest, d.annual[0].amount)}</strong>
          <div>
            <p>Nominal change from FY2017 to the proposed FY2027 budget.</p>
            <h3>Make the next chapter of your growth a deliberate one.</h3>
          </div>
        </div>
        <br />
        <p className="hm-intel-note">
          <i>Source:</i>{" "}
          <a href={d.source} target="_blank" rel="noreferrer">
            OMB FY2027 Analytical Perspectives, Chart 5-2 and Table 5-5 ↗
          </a>
          <i>
            . Nominal dollars, budget publication series; FY2027 proposed.
            Civilian spending excludes military IT and is not equivalent to
            contract obligations.
          </i>
        </p>
      </section>
      <section
        className="hm-intel-opportunities"
        aria-labelledby="hm-intel-op-title"
      >
        <div className="hm-intel-heading">
          <div>
            <div className="hm-intel-kicker">02. / Market composition</div>
            <h2 id="hm-intel-op-title">
              Some of your next customers may already be in plain sight.
            </h2>
          </div>
          <div className="hm-intel-controls">
            <span aria-live="polite">0{active + 1} / 03</span>
            <button
              type="button"
              disabled={active === 0}
              onClick={() => move(active - 1)}
              aria-label="Previous market panel"
            >
              ←
            </button>
            <button
              type="button"
              disabled={active === 2}
              onClick={() => move(active + 1)}
              aria-label="Next market panel"
            >
              →
            </button>
          </div>
        </div>

        <div className="hm-intel-scroll-hint">
          <span>Explore the market</span>
          <span>
            <i>Use the scrollbar below or click the arrows above</i>
            <span className="hm-intel-side-arrow"> →</span>
          </span>
        </div>

        <div
          ref={track}
          className="hm-intel-carousel"
          onScroll={sync}
          tabIndex={0}
          aria-label="Market intelligence panels"
          onKeyDown={(e) => {
            if (e.target !== e.currentTarget) return;
            if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
              e.preventDefault();
              move(
                Math.max(
                  0,
                  Math.min(2, active + (e.key === "ArrowRight" ? 1 : -1)),
                ),
              );
            }
          }}
        >
          {slides.map((slide, index) => (
            <OpportunitySlide key={slide.label} {...{ slide, index, image }} />
          ))}
        </div>
        <div className="hm-intel-buyer-focus">
          <div className="hm-intel-buyer-grid">
            <h3>
              Agencies with the biggest budgets aren't necessarily your firm's
              biggest opportunities.
            </h3>
            <div className="hm-intel-buyer-copy">
              <p>
                As you familiarize yourself with the figures above, recognize
                that the agencies spending the most on information technology
                are not necessarily the agencies that represent the greatest
                commercial potential for your particular business.
              </p>
              <p>
                Begin instead to identify the federal buyers whose requirements
                most closely align with your existing capabilities,
                qualifications and competitive advantages. It is within that
                intersection that some of your most commercially attractive
                opportunities may emerge.
              </p>
              <p>
                Imagine concentrating your business development efforts where
                demand for your particular expertise is established, competition
                is more favorable and your existing qualifications carry the
                greatest strategic value.
              </p>
            </div>
          </div>
          <div className="hm-intel-buyer-close">
            <p>
              Knowing where the government spends its money is always
              informative.
            </p>

            <p>
              Knowing where your business is best positioned to compete for
              those funds is valuable intelligence.
            </p>

            <p>
              Intelligence, transformed into power<small>...</small> held under
              perfect strategic control<small>...</small> and exercised with
              total precision
              <small>...</small>
            </p>

            <p>
              <strong>
                <b style={{ fontSize: "18px" }}>
                  This is where Highmark comes in.
                </b>
              </strong>
            </p>
          </div>
        </div>
      </section>
      <section
        className="hm-intel-position"
        aria-labelledby="hm-intel-position-title"
      >
        <div className="hm-intel-kicker">03. / Competitive positioning</div>
        <h2 id="hm-intel-position-title">
          Similar capabilities.
          <br />
          Similar eligibility.
          <br />
          Different results.
        </h2>
        <div className="hm-intel-position-grid">
          <div className="hm-intel-position-lead">
            <p>
              Two businesses can possess similar technical capabilities and
              eligibility, yet experience very different federal results. The
              distinction is worth understanding before you commit resources to
              another pursuit.
            </p>
            <p>
              Perhaps you have already registered in SAM and earned an 8(a),
              WOSB, HUBZone or SDVOSB certification. Take stock of the
              investment you have already made in becoming eligible. Put those
              advantages to work through a strategy designed to identify and
              pursue suitable requirements. Eligibility alone does not establish
              a pipeline or make a proposal competitive.
            </p>
            <p>
              The difference may not lie in adding more employees, more
              equipment or another certification. It may lie in what your
              business does with the advantages it already has.
            </p>
          </div>
          <div className="hm-intel-position-steps">
            {[
              [
                "01.",
                "The right things.",
                "Qualify requirements against your capabilities, eligibility, capacity and commercial objectives.",
              ],
              [
                "02.",
                "At the right times.",
                "Track acquisition forecasts, market research and recompetes to prepare before the solicitation arrives.",
              ],
              [
                "03.",
                "In the right contexts.",
                "Understand the buyer, incumbent and competitive landscape; develop a responsive pursuit strategy.",
              ],
              [
                "04.",
                "In the right ways.",
                "Translate your competitive advantages into a clear, compliant and differentiated proposal.",
              ],
            ].map(([number, title, body]) => (
              <div key={number}>
                <span>{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <p className="hm-intel-position-close">
          Bring those elements together. Give the qualifications you have earned
          a strategy worthy of the business you have built.
        </p>
      </section>
      <section
        className="hm-intel-cta"
        style={
          image
            ? {
                backgroundImage: `linear-gradient(90deg,rgba(0,0,0,.65),rgba(0,0,0,.88)),url("${image}")`,
              }
            : undefined
        }
      >
        <div>
          <div className="hm-intel-kicker">04. / Your next opportunity</div>
          <h2>
            Imagine your federal results finally reflecting the capabilities of
            the business you have built.
          </h2>
          <p>
            Whether you have yet to win your first award or your existing
            federal portfolio falls short of your ambitions, discover how much
            of your competitive potential may already be within reach.
          </p>
          <a href="#inquiries">
            Discover your competitive potential{" "}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </>
  );
}
