import { Link } from "react-router-dom";
import { itIntelligence as d } from "../data/industryIntelligence.js";
import { itMarket as m } from "../data/itMarket.js";
import CompetitionEditorial from "./CompetitionEditorial";
import HvacIntelligence from "./HvacIntelligence";
import RecentAwards from "./RecentAwards";
import ShortVersion from "./ShortVersion";
import { useRef, useState, useId, useEffect } from "react";
import "../styles/industry-intelligence.css";

// Formatters. Source data is in millions unless noted.
const money = (v, digits = 1) => `$${(v / 1000).toFixed(digits)}B`;
const mil = (v) =>
  v >= 1000 ? `$${(v / 1000).toFixed(2)}B` : `$${Math.round(v)}M`;
const pct = (v) => `${v.toFixed(1)}%`;
const change = (a, b) =>
  `${a >= b ? "+" : ""}${((a / b - 1) * 100).toFixed(1)}%`;

// Turns [link text](https://...) inside slide text into a real link.
const LINK = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;
const linkStyle = {
  color: "inherit",
  textDecoration: "underline",
  textDecorationColor: "rgba(211, 75, 50, 0.7)",
  textDecorationThickness: "1px",
  textUnderlineOffset: "0.2em",
};
// The arrow sits just after the words and isn't underlined.
const arrowStyle = {
  display: "inline-block",
  marginLeft: "0.2em",
  fontSize: "0.85em",
  textDecoration: "none",
};
function renderInline(text) {
  const out = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    if (match.index > last) out.push(text.slice(last, match.index));
    out.push(
      <a
        key={match.index}
        className="hm-inline-link"
        style={linkStyle}
        href={match[2]}
        target="_blank"
        rel="noopener noreferrer"
      >
        {match[1]}
        <span style={arrowStyle} aria-hidden="true">
          ↗
        </span>
      </a>,
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const latest = d.annual.at(-1).amount;
const prior = d.annual.at(-2).amount;
const cyber = d.cyber.at(-1).amount;
const c = m.competition;
const s = m.sdvosb;

const slideImages = [
  "/images/it-image-2.webp",
  "/images/it-image-4.webp",
  "/images/it-image-5.webp",
];

const usaspending = "USAspending · IT services";
const omb = "OMB FY2027";

const slides = [
  {
    title: "The advantage of eligibility.",
    label: "Set-aside channels",
    metric: pct(m.fy2025SmallShare),
    caption:
      "FY2025 federal IT services obligations awarded to small businesses",
    rows: m.setAsides,
    format: mil,
    sourceLabel: usaspending,
    sourceUrl: m.sources.usaspending,
    dataContext: `Across FY2025 and FY2026 new IT services awards, ${m.setAsideShareOfNewAwardDollars}% of obligations ran through a small-business set-aside or program once task orders are matched to their parent contracts. Total small business set-asides carried the most money, followed by SDVOSB and 8(a).

    Put another way, roughly $3 of every $10 in new federal IT services work was reserved for small businesses, and small firms won ${m.smallBusinessShareOfNewAwardDollars}% of the new-award dollars overall, so plenty of them are winning open competitions too. No special certification? The largest channel, total small business set-asides, only requires that your firm qualify as [small for its NAICS code](https://www.sba.gov/federal-contracting/contracting-guide/size-standards).`,
    overview: `In federal IT, small businesses aren't the whole field the way they are in the skilled trades. Most of the money is open to firms of every size, which is exactly why the set-aside lanes matter: they're the part of the market where a 20-person shop isn't bidding against an integrator with 10,000 employees.

That said, a set-aside only decides who is allowed to bid. It doesn't decide who wins, and plenty of certified firms have already discovered that registering in SAM and earning a certification by itself didn't bring in any more contracts than before.

The value shows up when that eligibility is pointed at the right buyers, in the right channel, at the right time.`,
    focus:
      "Highmark matches your size status and certifications to the set-aside channels where they carry the most weight, whether that's SDVOSB work at the VA, 8(a) orders on contracts like GSA's 8(a) STARS III or total small business set-asides across civilian agencies. Then we put your capabilities in front of the people who make those decisions, building a business relationship, and before the solicitation posts.",
    scope:
      "IT services = NAICS 541511, 541512, 541513 and 541519 with IT service codes (PSC D); hardware excluded. New-award obligations, FY2025 to FY2026. Orders inherit their parent contract's set-aside.",
  },
  {
    title: "The advantage of access.",
    label: "Contract vehicles",
    metric: pct(m.ordersUnderExistingContractsShare),
    caption:
      "Share of FY2025 to FY2026 new IT services dollars awarded as orders under existing contracts",
    rows: m.awardTypes,
    format: mil,
    sourceLabel: usaspending,
    sourceUrl: m.sources.usaspending,
    dataContext: `Delivery orders and BPA calls, both placed under contracts a firm already holds, carried ${pct(m.ordersUnderExistingContractsShare)} of new federal IT services dollars in FY2025 and FY2026. Standalone contracts and purchase orders carried the rest. And ${pct(m.multiYearShareOfDollars)} of the dollars went to awards that can run four years or longer.

    Put simply, most federal IT money doesn't go out as a fresh public bid. It goes out as an order to a firm that already holds the right contract, which is why which contracts your company holds, or teams on, matters about as much as what your company can do.`,
    overview: `Much of the federal IT market runs through contract vehicles: GSA's Multiple Award Schedule, governmentwide contracts like Alliant 2, NASA SEWP and 8(a) STARS III, and agency contracts written for a single program. Once a vehicle is awarded, the orders under it go to the firms that hold it.

That cuts both ways. Firms without the right vehicle never see a great deal of the work. But vehicles open on-ramps, holders take on subcontractors, and every order has an end date. One Army task order for network maintenance at Marine Corps Air Station Miramar in San Diego, placed with a small 8(a) firm under a contract it already held, has about $${Math.round(m.example.obligated * 1000)},000 obligated so far against $${m.example.potential} million in potential value through ${m.example.end}.

Its holder, end date and value all sit in public records long before the next competition appears, which makes the next recompete something together we can see coming and prepare for, as long as you know what to do and when.`,
    focus: `Give your next bidding cycle a clear head start. Long before a solicitation goes public, Highmark is already evaluating acquisition forecasts, historical awards, expiring task orders and vehicle on-ramps, identifying the pursuits that deserve your resources and introducing your business and its capabilities to the right federal buyers while those introductions can still make a difference.

Try to imagine Payday as the destination. A person can think of the bid proposal itself as the aircraft. Your aircraft may be exceptionally well engineered, but without a runway, a flight plan and someone who knows how to navigate the given federal "airspace", it isn't going very far.

Highmark doesn't simply take the controls for you when it's time to fly. We use our insight to not only build the runway and chart the course, but also to anticipate the weather conditions ahead, and bring the expertise to navigate them.

By the time your next solicitation arrives, our objective is to have your business cleared for takeoff.`,
    scope:
      "IT services = NAICS 541511, 541512, 541513 and 541519 with PSC D. New awards first signed in FY2025 or FY2026, obligations to date. Potential value includes unexercised options.",
  },
  {
    title: "The advantage of specialization.",
    label: "Cybersecurity",
    metric: money(cyber, 2),
    caption: "FY2027 estimated civilian cybersecurity spending",
    rows: d.cyberFunctions,
    format: (v) => money(v, 2),
    sourceLabel: `${omb} · Tables 5-5 and 5-6`,
    sourceUrl: d.source,
    dataContext: `The FY2027 civilian cybersecurity budget is estimated at $12.23 billion, representing a modest decline from FY2026. Among civilian CFO Act agencies, Protect and Detect account for the largest allocations under the NIST Cybersecurity Framework, followed by Respond, Govern, Identify and Recover. The distribution illustrates the range of specialized cybersecurity requirements across the federal marketplace.

    Something particularly attractive about cybersecurity is the enduring nature of the need itself. The federal government's responsibility to protect its systems does not simply expire when a contract does.`,
    overview: `While Protect and Detect represent the largest reported spending categories among civilian CFO Act agencies, the full commercial potential of any given cybersecurity specialization cannot necessarily be determined by the size of its respective budget alone, and much as it's been stated previously.

In fact, instead of the obvious choice for the most plentiful fields, we might just as easily find certain other companies particularly attractive opportunities within smaller, more specialized segments of the marketplace having less competition. Part of the advantage of specialization then, when accompanied by the right market intelligence, is knowing which opportunities other businesses may be overlooking.

As Efraim Diveroli, played by Jonah Hill in the 2016 film War Dogs, memorably explains:

"Everybody’s fighting over the same pie, but they’re ignoring the crumbs. I live on crumbs... like a rat. And when you're dealing with the Pentagon, crumbs are worth millions."

What's considered a mere crumb in the federal marketplace could represent the first in a series of landmark contracts for your business. Find out how today.`,
    focus:
      "Put your existing technical expertise to work in a more focused federal pursuit strategy right now, today. Highmark evaluates security requirements against your qualifications, capacity and solicitation terms to surface and identify those pursuits most worth your resources. Looking at the future ahead, when someone like yourself thinks about it in these terms, why not begin forming a business relationship with the most reliable and deeply budgeted customer you'd ever be able to earn the business thereof?",
    scope:
      "Headline: all reporting civilian agencies (Table 5-5). Bars: FY2027 civilian CFO Act agencies only, NIST functions (Table 5-6). These figures overlap the IT totals above, so the two shouldn't be added together.",
  },
];

function Bars({ rows, format = mil }) {
  const max = Math.max(...rows.map((r) => r[1]));
  return (
    <div className="hm-intel-bars">
      {rows.map(([name, value]) => (
        <div key={name} className="hm-intel-bar">
          <div>
            <span>{name}</span>
            <strong>{format(value)}</strong>
          </div>
          <span className="hm-intel-track" aria-hidden="true">
            <span style={{ width: `${(value / max) * 100}%` }} />
          </span>
        </div>
      ))}
    </div>
  );
}

function OpportunitySlide({ slide, index }) {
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
          backgroundImage: `linear-gradient(0deg,rgba(0,0,0,.92) 0%,rgba(0,0,0,.65) 45%,rgba(0,0,0,.4) 100%),url("${slideImages[index]}")`,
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
              <Bars rows={slide.rows} format={slide.format} />
              {slide.dataContext.split(/\n\s*\n/).map((paragraph, i) => (
                <p className="hm-intel-data-context" key={i}>
                  {renderInline(paragraph.trim())}
                </p>
              ))}
            </>
          ) : (
            <>
              <h4>{tabs[tab]}</h4>
              {(tab === 1 ? slide.overview : slide.focus)
                .split(/\n\s*\n/)
                .map((paragraph, i) => (
                  <p key={i}>{renderInline(paragraph.trim())}</p>
                ))}
            </>
          )}
        </div>
        <div className="hm-intel-source">
          <p>{slide.scope}</p>
          <a href={slide.sourceUrl} target="_blank" rel="noreferrer">
            {slide.sourceLabel} ↗
          </a>
        </div>
      </div>
    </article>
  );
}

// "The short version" band under the hero. Figures come from the audited
// data file, so they stay in step with the rest of the page.
const SHORT_VERSION = [
  [
    `$${(m.fy2025 / 1000).toFixed(1)} billion`,
    `Federal IT services contract obligations in FY2025. Small businesses received ${Math.round(m.fy2025SmallShare)}% of that total.`,
  ],
  [
    "Three or fewer",
    "Offers received on most competed new federal IT awards. These are small fields.",
  ],
  [
    "Nearly 9 in 10",
    "New IT award dollars went through existing contract vehicles or purchasing agreements. Highmark identifies where your firm can compete and the best route in.",
  ],
];
const SHORT_NOTE =
  "USAspending, FY2025 (FY2025 to FY2026 for offers and award routes). Details below.";

// Objections IT firm owners raise before pursuing federal work.
const OBJECTIONS = [
  [
    "“CMMC will cost more than the work is worth.”",
    "It can, if you pursue the wrong contracts. CMMC is a Defense Department requirement, and the level a contract calls for depends on the information it handles. The lowest level is an annual self-assessment, and civilian agencies don't require CMMC at all. We qualify each opportunity against your current certification status, so you invest in compliance only where the contracts justify it.",
  ],
  [
    "“The big integrators win everything.”",
    "Not on set-asides, which exclude them by design, and most competed IT awards draw three offers or fewer. Large primes also need capable small businesses to meet their subcontracting goals. We find the set-aside pursuits worth your effort and the primes that need what you do, then decide with you whether to prime, team or subcontract.",
  ],
  [
    "“Federal sales cycles take too long.”",
    "They're long, but they're also predictable. Forecasts, sources sought notices and contract end dates are published months or years ahead, so the work you'll compete for next year is visible now. We build a pipeline that matches that calendar, so there's always a pursuit maturing while you deliver on the last one.",
  ],
];

export default function IndustryIntelligence({ industry }) {
  const track = useRef(null);
  const [active, setActive] = useState(0);

  // Left and right arrow keys move the carousel while it's on screen.
  const activeRef = useRef(0);
  useEffect(() => {
    activeRef.current = active;
  }, [active]);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let visible = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    function onKey(e) {
      if (!visible || e.defaultPrevented) return;
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      if (
        e.target.closest?.("input, textarea, select, [contenteditable='true']")
      )
        return;
      const next = Math.max(
        0,
        Math.min(
          slides.length - 1,
          activeRef.current + (e.key === "ArrowRight" ? 1 : -1),
        ),
      );
      const child = el.children[next];
      if (!child) return;
      e.preventDefault();
      el.scrollTo({
        left: child.offsetLeft,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    }
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      io.disconnect();
    };
  }, [industry]);

  if (industry === "hvac") return <HvacIntelligence industry="hvac" />;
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
    const distances = Array.from(el.children).map((child) =>
      Math.abs(child.offsetLeft - el.scrollLeft),
    );
    setActive(distances.indexOf(Math.min(...distances)));
  }
  return (
    <>
      <ShortVersion items={SHORT_VERSION} note={SHORT_NOTE} />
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
        <div className="hm-intel-intro-row">
          <div className="hm-intel-intro">
            <p>
              As you are looking at the figures below, we invite you to consider
              with us just how much of the federal marketplace, its protocols
              and its procedures your company may have actively explored, and
              how much may have seemed beyond your reach...
            </p>
            <p className="hm-intel-pivot">
              <small>...</small>Until a moment just like this.
            </p>
          </div>
          <RecentAwards />
        </div>
        <div className="hm-intel-stat-grid">
          <div>
            <strong>{money(latest)}</strong>
            <p>FY2027 proposed civilian IT investment</p>
            <p className="hm-intel-meaning">
              Only if you would, allow yourself to begin to visualize how much
              of the above $75.7B investment figure may ultimately be directed
              toward the very services your business is already providing, right
              now. You may not need a new line of commercial business. You may
              find that what you are needing is another, new and perhaps larger
              market for the business you have.
            </p>
            <p className="hm-intel-meaning">
              And that money is already moving. In FY2025 alone, agencies
              obligated {mil(m.fy2025)} on IT services contracts, and{" "}
              {pct(m.fy2025SmallShare)} of it went to small businesses.
            </p>
          </div>
          <div>
            <strong>{change(latest, prior)}</strong>
            <p>Change from FY2026 budget figure</p>
            <p className="hm-intel-meaning">
              Preparation in govcon is not just smart work, it's critical.
              Regarding the FY2027 budget's proposed 11.4% increase, Highmark tracks
              relevant agency acquisition plans well before any related
              solicitations post. This is important because by the time a given
              solicitation goes public, the window to get in front of it
              successfully has usually closed, and plenty of firms have learned
              that lesson the hard way. If enacted, the proposed FY2027 budget
              would increase civilian IT investment by 11.4% over FY2026,
              bringing it back to approximately FY2025 levels.
            </p>
          </div>
          <div>
            <strong>{c.medianOffers}</strong>
            <p>
              Median offers received on competed new federal IT services awards,
              FY2025 to FY2026
            </p>
            <p className="hm-intel-meaning">
              More than half of all competed new IT services awards drew three
              offers or fewer, and more than 1 in 4 drew just one. These aren't
              crowded auctions. They're small fields, where preparation and
              positioning count for far more than they would anywhere near a
              commercial RFP.
            </p>
          </div>
        </div>

        <CompetitionEditorial>
          <p className="hm-intel-meaning">
            Sometimes it isn't until one begins looking at figures of this
            magnitude... perhaps just like right now... right here... with us...
            that one really begins to appreciate what earning even a remarkably
            tiny fraction of the $45.57 billion federal agencies obligated on IT
            services contracts in FY2025 could mean to one's own
            business and bottom line. It's no exaggeration to suggest that even
            a sliver of a thin slice of the Federal IT marketplace could
            represent a life-changing amount of revenue for most small
            businesses.
          </p>
          <p className="hm-intel-meaning">
            Across {c.n.toLocaleString()} competed new federal IT services
            awards with a reported offer count, {pct(c.threeOrFewerShare)} drew
            three offers or fewer, and {pct(c.fiveOrFewerShare)} drew five or
            fewer.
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
            The market itself is wide open in another sense, too.{" "}
            {c.distinctWinners.toLocaleString()} different firms won new federal
            IT services awards in FY2025 and FY2026, and the ten largest took{" "}
            {pct(c.top10Share)} of the money. That leaves roughly two-thirds of
            it spread across thousands of firms, most of them small.
          </p>
          <p className="hm-intel-meaning">
            There is a catch, though, and in IT it's a big one. Nearly 9 of
            every 10 new-award dollars went out as orders under contracts that
            were already in place, and only the holders of those contracts get
            to bid. Some of the smallest fields are small precisely because the
            field was set years earlier. Knowing which corners are
            genuinely open to your business, and which only look that way, and
            moreover how to approach them, is where the real advantage lies.
          </p>
          <p className="hm-intel-meaning">
            Sometimes the best path in can be a direct award. Sometimes it's a
            spot on the right multiple-award contract when it next opens to new
            holders, or a subcontract under a prime that already holds one. Or
            perhaps what we discover together calls for a different strategy
            entirely.
          </p>
          <p className="hm-intel-meaning">
            In any case, those relatively small fields of competition become
            that much more interesting when considered alongside the sheer
            volume of business brought to market day after day. According to
            GSA, SAM.gov posts more than 24,000 new opportunities and notices
            every month, or around 800 per day on average. This means for those
            who will make the choice to just go for it, with us: your business
            needn't be competitive across more than a remarkably small segment
            of this marketplace to develop a healthy federal pipeline backed by
            a growing history of positive past performance.
          </p>
          <p className="hm-intel-meaning">
            The important thing, again, is in knowing which corners to look. And
            the more and more you are able to realize what our knowing how to
            find opportunities like these could mean for your business, the more
            and more you can allow yourself to continue imagining a brighter,
            more lucrative future waiting in government contracting... now... as
            we invite you to begin to recognize, this is precisely the kind of
            intelligence Highmark exists to put to work for your organization's
            benefit.
          </p>
        </CompetitionEditorial>

        <div className="hm-intel-capture-context">
          <p>
            Quick question: How differently might your next bid proposal be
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
            statistically, year after year, for the foreseeable future.
          </p>

          <p className="hm-intel-chart-context">
            And this marketplace is continuing to move forward... right now...
            even as you are reading these words... and that's with or without
            the submission of your own bids. What, then, might someone in your
            shoes realistically stand to lose by exploring their possibilities
            in a case just like this? Likely remarkably little in comparison to
            what one may ultimately gain.
          </p>

          <p className="hm-intel-chart-context">And this is true.</p>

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
          <i>Sources:</i>{" "}
          <a href={d.source} target="_blank" rel="noreferrer">
            OMB FY2027 Analytical Perspectives, Chart 5-2 and Table 5-5 ↗
          </a>
          <i>
            . Nominal dollars, budget publication series; FY2027 proposed.
            Civilian spending excludes military IT and is not equivalent to
            contract obligations.{" "}
          </i>
          <a href={m.sources.usaspending} target="_blank" rel="noreferrer">
            USAspending.gov, retrieved Dec. 16, 2026 ↗
          </a>
          <i>
            . Contract obligations, nominal dollars. IT services = NAICS 541511,
            541512, 541513 and 541519 with IT service codes (PSC D), hardware
            excluded. FY2026 may be incomplete due to DoD's 90-day reporting
            delay.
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
            <span aria-live="polite">
              0{active + 1} / 0{slides.length}
            </span>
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
              disabled={active === slides.length - 1}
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
                  Math.min(
                    slides.length - 1,
                    active + (e.key === "ArrowRight" ? 1 : -1),
                  ),
                ),
              );
            }
          }}
        >
          {slides.map((slide, index) => (
            <OpportunitySlide key={slide.label} {...{ slide, index }} />
          ))}
        </div>
        <div className="hm-intel-buyer-focus">
          <div className="hm-intel-buyer-grid">
            <h3>
              Agencies with the biggest budgets aren't necessarily your firm's
              biggest opportunities.
            </h3>
            <div className="hm-intel-buyer-copy">
              <Bars rows={m.agencies} format={(v) => money(v, 2)} />
              <p>
                Defense, Veterans Affairs and GSA together accounted for about
                56% of FY2025 federal IT services obligations. But the biggest
                buyers aren't always the most open to smaller firms: GSA's
                Federal Acquisition Service sent only about 12% of its IT
                services dollars to small businesses in FY2025 and FY2026, and
                the Defense Information Systems Agency about 24%. Some smaller
                buyers ran the other way. U.S. Citizenship and Immigration
                Services, USDA's Office of the Chief Financial Officer, the
                Department of Labor, the Justice Department's Offices, Boards
                and Divisions and the FDA each sent between 61% and 72% of
                theirs to small businesses.
              </p>
              <p>
                Instead, Highmark uses careful research to identify only the
                correct, key federal buyers whose requirements most closely
                align with your existing capabilities, qualifications and unique
                competitive advantages. Within that resulting intersection is
                where some of your most commercially attractive opportunities
                would be seen to emerge.
              </p>
            </div>
          </div>
          <div className="hm-intel-buyer-grid">
            <h3>Closer to home.</h3>
            <div className="hm-intel-buyer-copy">
              <Bars rows={m.regions} format={mil} />
              <p>
                New federal IT services awards performed in the Southwest,
                FY2025 and FY2026 combined. Southern California is the deepest
                pool, and small businesses won about{" "}
                {Math.round(m.regionSmallShare["Southern California"])}% of
                those dollars. Utah and Nevada are smaller, but small businesses
                won nearly all of theirs. Arizona ran the other way, at about a
                third. And because a great deal of federal IT work isn't tied to
                one base or building, your market can reach well beyond your own
                region.
              </p>
            </div>
          </div>
          <div className="hm-intel-buyer-close" style={{ paddingTop: "52px" }}>
            <p>
              Knowing where the government spends its money is always
              informative.
            </p>

            <p>
              Knowing where your business is best positioned to compete for
              those set-aside funds is actionable intelligence.
            </p>

            <p>
              Business intelligence, transformed into power<small>...</small>{" "}
              held under complete strategic control<small>...</small> and
              exercised with total precision
              <small>...</small>
            </p>

            <p>
              <strong>
                <b style={{ fontSize: "35.84px", fontWeight: "500" }}>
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
              Public contract records tell the story plainly. In FY2025 and
              FY2026, {s.firms} different firms in total won federal IT services
              contracts set aside for service-disabled veteran-owned small
              businesses. On paper, many of those firms looked nearly
              interchangeable: the same certification, the same set-aside
              channel, having competed for the same pool of work. Yet their
              federal results couldn't have been more different. The top five
              each won between {mil(s.top5Low)} and {mil(s.top5High)} in new
              awards, and together took more than half the money. Around half
              had won less than ${s.medianPerFirm.toFixed(1)} million. And those
              are only the firms that won anything at all. Other set-aside
              programs show how many never do. According to{" "}
              <a
                href="https://www.gao.gov/assets/gao-22-104512.pdf#page=22"
                target="_blank"
                rel="noreferrer"
              >
                GAO (2022)
              </a>
              , in a typical year about 60% of 8(a) participants weren't awarded
              a <em>single</em> 8(a) contract.
            </p>
            <p>
              So what are the firms at the top doing that the rest aren't? It
              isn't secret handshakes, or something else we can find "on paper".
              Look instead at the positioning and preparation that happens (or
              doesn't) long before the bid, out of view, in the places most firms
              never think to look.
            </p>
            <p>
              Perhaps you then, as well, can say you've registered in SAM and
              earned an 8(a), WOSB, HUBZone or SDVOSB certification, and yet
              aren't winning any more than previously. You've learned that
              eligibility alone does not establish a pipeline or make a proposal
              competitive. Put those advantages to work through a strategy
              designed to identify and pursue suitable requirements instead of
              settling for anything less.
            </p>
            <p>
              Because the important difference between where you are and where
              you want your business to be may not lie in adding more employees,
              more equipment or gaining yet another certification. It may lie in
              what your business does with the advantages it already has, and
              how.
            </p>
          </div>
          <div className="hm-intel-position-steps">
            {[
              [
                "01.",
                "The right requirements.",
                "Qualify requirements against your technical capabilities, labor categories, clearances, CMMC or FedRAMP status and certifications.",
              ],
              [
                "02.",
                "At the right times.",
                "Track acquisition forecasts, expiring task orders and contract on-ramps to prepare before the solicitation arrives.",
              ],
              [
                "03.",
                "In the right contexts.",
                "Know the buyer, the incumbent and the contract vehicle, and decide whether to prime, team or subcontract.",
              ],
              [
                "04.",
                "In the right ways.",
                "Price your labor categories competitively and translate your technical experience into a compliant, differentiated proposal.",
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
          Let us bring those elements together. Give the qualifications you have
          earned a strategy worthy of the business you have so painstakingly
          constructed.
        </p>
      </section>
      <section
        className="hm-intel-objections"
        aria-labelledby="hm-intel-objections-title"
      >
        <div className="hm-intel-kicker">04. / Before you decide</div>
        <h2 id="hm-intel-objections-title">
          What keeps capable IT firms out.
        </h2>
        <div className="hm-intel-objection-grid">
          {OBJECTIONS.map(([title, body]) => (
            <div className="hm-intel-objection" key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </section>
      <section
        className="hm-intel-cta"
        style={{
          backgroundImage: `linear-gradient(90deg,rgba(0,0,0,.65),rgba(0,0,0,.88)),url("/images/it-image-3.webp")`,
        }}
      >
        <div>
          <div className="hm-intel-kicker">05. / Your next opportunity</div>
          <h2>
            Imagine your federal results finally reflecting the capabilities of
            the business you have built.
          </h2>
          <p>
            Whether you have yet to win your first award or your existing
            federal portfolio falls short of your ambitions, discover how much
            of your competitive potential may already be within reach.
            Start with a free snapshot of your federal market: the agencies
            buying your services in your region, how they buy them, and who has
            been winning that work at what prices.
          </p>
          <a href="#inquiries">
            Discover your competitive potential{" "}
            <span aria-hidden="true">↗</span>
          </a>
          <Link className="hm-intel-cta-secondary" to="/solutions">
            Or find your starting point <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </>
  );
}
