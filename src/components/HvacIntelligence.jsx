import { Link } from "react-router-dom";
import { hvacIntelligence as d } from "../data/hvacIntelligence.js";
import { useRef, useState, useId, useEffect } from "react";
import CompetitionEditorial from "./CompetitionEditorial";
import "../styles/industry-intelligence.css";
import SouthwestMap from "./SouthwestMap";
import ShortVersion from "./ShortVersion";

// Formatters. Source data is in millions unless noted.
const mil = (m) =>
  m >= 1000 ? `$${(m / 1000).toFixed(2)}B` : `$${Math.round(m)}M`;
const pct = (v) => `${v.toFixed(1)}%`;
const bil = (b) => `$${b.toFixed(1)}B`;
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
  for (const m of text.matchAll(LINK)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(
      <a
        key={m.index}
        className="hm-inline-link"
        style={linkStyle}
        href={m[2]}
        target="_blank"
        rel="noopener noreferrer"
      >
        {m[1]}
        <span style={arrowStyle} aria-hidden="true">
          ↗
        </span>
      </a>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const firstYear = d.annual[0];
const lastFull = d.annual.filter((x) => !x.preliminary).at(-1);

const slideImages = [
  "/images/hvac-image-2.webp",
  "/images/hvac-image-4.webp",
  "/images/hvac-image-5.webp",
];

const slides = [
  {
    title: "The advantage of eligibility.",
    label: "Set-aside channels",
    metric: pct(d.trade.fy2025SmallShare),
    caption:
      "FY2025 plumbing, heating and AC contractor obligations awarded to small businesses",
    rows: d.setAsides,
    format: mil,
    sourceLabel: "USAspending · NAICS 238220",
    sourceUrl: d.sources.usaspending,
    dataContext: `Across FY2025 and FY2026 new awards to plumbing, heating and air-conditioning contractors, ${d.setAsideShareOfNewAwardDollars}% of obligations ran through a small-business set-aside or program once task orders are matched to their parent contracts. Total small business set-asides carried the most money, followed by SDVOSB set-asides, which dominate at the VA.
    
    Put another way, roughly $4 of every $5 in this trade was set aside for small businesses like yours. No special certification? The largest channel, total small business set-asides, only requires that your firm qualify as [small for its NAICS code](https://www.sba.gov/federal-contracting/contracting-guide/size-standards). And if you're service-disabled veteran-owned, the VA is close to home turf: SDVOSB set-asides alone carried about 71% of its trade-contractor dollars.`,
    overview: `In this trade, small businesses aren't an afterthought. They're nearly the entire field. That means a qualified HVAC contractor is mostly competing against a small handful of other small firms for these dollars, not against national giants.

That said, a set-aside only decides who is allowed to bid. It doesn't decide who wins, and plenty of certified firms have already discovered that registering in SAM and earning a certification by itself didn't bring in any more contracts than before.

The value shows up when that eligibility is pointed at the right buyers, in the right channel, at the right time.`,
    focus:
      "Highmark matches your size status and certifications to the set-aside channels where they carry the most weight, whether that's SDVOSB work at the VA, 8(a) work on Air Force installations or total small business set-asides across civilian agencies. Then we put your capabilities in front of the people who make those decisions, building a business relationship, and before the solicitation posts.",
    scope:
      "NAICS 238220 includes plumbing. New-award obligations, FY2025 to FY2026; FY2026 preliminary. Orders inherit their parent contract's set-aside.",
  },
  {
    title: "The advantage of recurrence.",
    label: "Work mix",
    metric: pct(d.maintenanceRepairShare),
    caption:
      "Share of FY2025 trade-contractor obligations spent on maintenance and repair",
    rows: d.workMix,
    format: pct,
    sourceLabel: "USAspending · NAICS 238220 by service code",
    sourceUrl: d.sources.usaspending,
    dataContext: `Building maintenance and repair (${pct(d.workMix[0][1])}) and equipment maintenance and repair (${pct(d.workMix[1][1])}) together made up ${pct(d.maintenanceRepairShare)} of FY2025 federal trade-contractor obligations. New construction was only ${pct(d.workMix[2][1])}. Among HVAC-specific service awards, contracts between $100K and $5M were ${d.midBand.shareOfAwards}% of FY2025 new awards but ${d.midBand.shareOfDollars}% of new-award dollars.
    
    Put simply, most of this money pays for the work your service techs already do every week, not ground-up builds that require you to go monkeying around with a general contractor-sized balance sheet. And most of the dollars land in contract sizes an established HVAC firm can realistically take on.`,
    overview: `Federal HVAC isn't mainly a market of giant one-time construction projects. It's a market of chillers, boilers, air handlers and cooling towers that have to keep running, and the contracts that keep them running over a period of time.

    Many of those contracts are written as a base year plus four option years. A single successful pursuit can therefore position your company for several years of recurring work, provided those options are exercised. That aside, [one VA San Diego preventive maintenance contract](https://www.usaspending.gov/award/CONT_AWD_36C26225C0002_3600_-NONE-_-NONE-) covering 80 air handlers, for example, has about $2.15 million obligated so far against $4.41 million in potential value through 2029.

    A five-year service contract has a five-year clock. Its incumbent, end date and value all sit in public records long before the next solicitation appears, which makes the next recompete something together we can see coming and prepare for, as long as you know what to do and when.`,
    focus:
      "Highmark tracks expiring maintenance contracts, option periods and incumbents at the facilities you can actually serve, so your next pursuit is built around and aimed toward recurring revenue rather than one-time installs, and your proposal arrives ready before the recompete window opens.",
    scope:
      "Work mix: NAICS 238220 FY2025 obligations by PSC group. Award-size figures: PSCs J041, N041, Z1NB and Z2NB, FY2025 new awards, base-action obligations. Potential value includes unexercised options.",
  },
  {
    title: "The advantage of necessity.",
    label: "Aging infrastructure",
    metric: `$${d.backlog.governmentwideFY2024B}B`,
    caption:
      "Governmentwide deferred maintenance and repair, FY2024 (estimated need, not funding)",
    rows: d.backlog.dod,
    format: bil,
    sourceLabel: "GAO-26-108785; CRS IN12731",
    sourceUrl: d.sources.gao,
    dataContext: `GAO reports that federal deferred maintenance and repair grew from $${d.backlog.governmentwideFY2017B}B in FY2017 to $${d.backlog.governmentwideFY2024B}B in FY2024. The bars show the Department of Defense alone, which rose from $127.5B in FY2022 to $278.4B in FY2025 according to CRS. These are estimates of unmet need. They are not appropriations, and they are not HVAC-specific.
    
    Behind those numbers are real buildings, with however many likely inside your service area, running chillers, boilers and air handlers that have waited years for repair or replacement. When funding comes through, some of that backlog becomes contract work. We'll be ready. Your company can be too.`,
    overview: `We all know mechanical systems don't stop aging when budgets get tight. [GAO found](https://www.gao.gov/products/gao-26-107255) failed air conditioning led soldiers at Fort Benning to sleep outdoors during extreme heat. [The Justice Department's inspector general](https://oig.justice.gov/news/doj-oig-releases-management-alert-identifying-concerns-federal-correctional-institution-terre) measured housing units at FCI Terre Haute between 79 and 89 degrees, with only 2 of 10 units air-conditioned.

    At the same time, the government's own maintenance workforce is stretched thin. [GAO found](https://www.gao.gov/products/gao-26-106832) that every DoD joint base with workforce data was short on facility maintenance staff, some with as few as 68% of their positions filled, and those staffing targets haven't been updated even as the bases have grown. The Bureau of Prisons [reports](https://www.oversight.gov/sites/default/files/documents/reports/2026-09/26-100.pdf) it cannot attract employees with specialized HVAC skills.

    A backlog is not a purchase order. But when the money does arrive, a stretched in-house workforce means more of that work is likely to flow to known contractors already positioned to take it, perhaps just like your own company soon enough.`,
    focus:
      "Highmark separates backlog estimates, budget requests and real contract obligations, so you know which facilities and agencies are converting need into procurement, and moreover: you'll find yourself positioned there when they do.",
    scope:
      "Backlog = estimated cost of unmet maintenance and repair, not funding or contract spending. Not HVAC-specific. DoD series from CRS IN12731.",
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
    `$${(d.trade.fy2025 / 1000).toFixed(2)} billion`,
    `Federal contract obligations to plumbing, heating and air-conditioning contractors in FY2025. Small businesses received ${Math.round(d.trade.fy2025SmallShare)}% of that total.`,
  ],
  [
    `${Math.round(d.maintenanceRepairShare)}%`,
    "Spent on maintenance and repair rather than new construction.",
  ],
  [
    "Three",
    "Median offers on competed HVAC and mechanical-trade awards. Highmark identifies contracts that fit your crews, capabilities and service area.",
  ],
];
const SHORT_NOTE =
  "USAspending, FY2025 (FY2025 to FY2026 for offers). Details below.";

// Objections HVAC owners raise before considering federal work.
const OBJECTIONS = [
  [
    "“We don't have the crews.”",
    "More work isn't necessarily good news when skilled labor is already difficult to find. But your next federal contract doesn't have to require a larger workforce. With the scope, schedule, location and potential duration established before bidding, we can identify contracts suited to your existing crews and available capacity.",
  ],
  [
    "“The paperwork will bury us.”",
    "Federal contracting comes with its own administrative demands, but they don't have to become expensive surprises. Wage rates, reporting and invoicing requirements are all set out in the solicitation. We examine them with you before you commit to a bid, so you can account for them in your pricing and protect your margins.",
  ],
  [
    "“We've never done federal work.”",
    "You may have been building a relevant past performance record for years without ever serving a federal customer. The hospitals, campuses and commercial facilities your crews already maintain can provide compelling evidence of your capabilities. We identify where that experience matches what federal evaluators score and position it to your competitive advantage.",
  ],
];

export default function HvacIntelligence({ industry }) {
  const track = useRef(null);
  const [active, setActive] = useState(0);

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

  if (industry !== "hvac") return null;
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
  const c = d.competition;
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
          Your next major service contract
          <br />
          may not come from a property manager.
        </h2>
        <div className="hm-intel-intro-row">
          <div className="hm-intel-intro">
            <p>
              As you are looking over the figures below, consider how many
              federal buildings sit within your service area right now: military
              bases, VA medical centers, federal prisons, research labs and
              office buildings, each one running chillers, boilers and air
              handlers that someone has to keep working...
            </p>
            <p className="hm-intel-pivot">
              <small>...</small>And ask yourself who that someone is.
            </p>
          </div>
          <SouthwestMap />
        </div>
        <div className="hm-intel-stat-grid">
          <div>
            <strong>{mil(d.trade.fy2025)}</strong>
            <p>
              FY2025 federal obligations to plumbing, heating and AC contractors
            </p>
            <p className="hm-intel-meaning">
              Over a billion dollars flowed through the federal contracting
              system to mechanical trade contractors in FY2025, and{" "}
              {pct(d.trade.fy2025SmallShare)} of it went to small businesses.
              The work your crews already do every day is work the federal
              government buys every day.
            </p>
            <p className="hm-intel-meaning">
              The question isn't whether the demand exists. It's whether your
              business is positioned to meet it.
            </p>
          </div>
          <div>
            <strong>{change(lastFull.amount, firstYear.amount)}</strong>
            <p>
              Growth in HVAC-specific federal service obligations, FY
              {firstYear.year} to FY{lastFull.year}
            </p>
            <p className="hm-intel-meaning">
              Federal obligations for HVAC maintenance, repair, installation and
              plant work grew from {mil(firstYear.amount)} to at least{" "}
              {mil(lastFull.amount)} in nine years, a 9.3% annual pace.
            </p>
            <p className="hm-intel-meaning">
              With the above facts kept firmly in mind: preparation in govcon is
              not just smart work, it's critical. By the time a given
              solicitation goes public, the window to get in front of it has
              usually closed, and plenty of firms have learned that lesson the
              hard way. We keep your company ahead of the torrent of federal
              opportunities, and we keep you in the best position to win. And to
              keep winning.
            </p>
          </div>
          <div>
            <strong>{c.medianOffers}</strong>
            <p>
              Median offers received on competed new federal HVAC awards, FY2025
              to FY2026
            </p>
            <p className="hm-intel-meaning">
              More than half of all competed new HVAC awards drew three offers
              or fewer, and about 1 in 5 drew just one. These aren't crowded
              auctions. They're small fields, where preparation and positioning
              count for a great deal.
            </p>
          </div>
        </div>

        <CompetitionEditorial
          metrics={[
            [
              "3.62",
              "Average bidders per competed federal contract over $25,000",
              "All industries",
            ],
            [
              String(c.medianOffers),
              "Median offers on competed new federal HVAC awards",
              "FY2025–FY2026",
            ],
            [
              "1 in 5",
              "Competed new federal HVAC awards that drew a single offer",
              "FY2025–FY2026",
            ],
          ]}
          note={
            <>
              The all-industries figure is HigherGov's FY2024 average of
              bidders per competed solicitation, sole-source awards excluded (
              <a
                href="https://www.highergov.com/news/the-lowest-competition-federal-contracts-6063344/"
                target="_blank"
                rel="noreferrer"
              >
                HigherGov, December 31, 2024 ↗
              </a>
              ). The HVAC figures are Highmark's FY2025 and FY2026 research,
              which counts offers received per award from USAspending (PSC
              J041 and NAICS 238220, n = {c.n.toLocaleString()}).
            </>
          }
        >
          <p className="hm-intel-meaning">
            Sometimes it isn't until one sees these figures laid out that the
            size of the opportunity really comes into focus. Across{" "}
            {c.n.toLocaleString()} competed new federal HVAC awards with a
            reported offer count, {pct(c.threeOrFewerShare)} drew three offers
            or fewer, and {pct(c.fiveOrFewerShare)} drew five or fewer.
          </p>
          <p className="hm-intel-meaning">
            And knowing that most federal trade-contractor dollars run through
            set-asides reserved for qualifying small businesses, one might begin
            to appreciate the strategic value of an 8(a), WOSB, HUBZone or
            SDVOSB certification. Not the certification on its own, as many
            certified firms have already discovered, but the certification put
            to work in the right sectors and marketed in the right ways.
          </p>
          <p className="hm-intel-meaning">
            The market itself is wide open in another sense, too.{" "}
            {c.distinctJ041Winners.toLocaleString()} different firms won new
            federal HVAC maintenance and repair awards in FY2025 and FY2026, and
            the ten largest took only {pct(c.top10J041Share)} of the money.
            Unlike some federal markets, no small circle of incumbents owns this
            one.
          </p>
          <p className="hm-intel-meaning">
            Some of the thinnest fields, though, can easily sit where entry is
            hardest: such as task orders reserved only for existing contract
            holders, equipment maker service work and urgent small repairs.
            Knowing which corners are genuinely open to your business,
            and which only look that way, and moreover how to approach them, is
            where the real advantage lies.
          </p>
          <p className="hm-intel-meaning">
            Sometimes the best path in can be a direct award. Sometimes it's a
            position on the right multiple-award contract that becomes a new
            stream of revenue, or a subcontract under the prime that already
            holds a base's operations contract. Or perhaps what we discover
            together calls for a different strategy entirely.
          </p>
          <p className="hm-intel-meaning">
            Either way, this is precisely the kind of intelligence Highmark
            exists to put to work for your organization's benefit.
          </p>
        </CompetitionEditorial>

        <div className="hm-intel-capture-context">
          <p style={{ letterSpacing: -0.025 + "px" }}>
            Imagine this right now: How differently might your next bid proposal
            be received when the facility staff evaluating it already know about
            your crews, your response times and the equipment you service among
            other details?
          </p>
          <p style={{ letterSpacing: 0.025 + "px", fontWeight: 500 }}>
            Put simply, your proposal should never be the government's first
            introduction to your business. It should be the continuation of a
            conversation that began months earlier.
          </p>
        </div>
        <div className="hm-intel-history">
          <h3>
            While you have been building your business, federal HVAC spending
            has been building right alongside it.
          </h3>

          <p className="hm-intel-chart-context">
            Put the past decade in visual perspective below. HVAC-specific
            federal service obligations more than doubled between FY
            {firstYear.year} and FY{lastFull.year}, and FY2026 set a new high.
          </p>

          <p className="hm-intel-chart-context">
            And this market keeps moving forward... with or without your bids.
            What might someone in your shoes realistically stand to lose by
            exploring their possibilities? Likely very little compared to what
            one may stand to gain. And that's important.
          </p>

          <div
            className="hm-intel-chart"
            aria-label="HVAC-specific federal service obligations, millions of dollars"
          >
            {d.annual.map(({ year, amount, preliminary }) => (
              <div
                className={`hm-intel-column ${preliminary ? "proposed" : ""}`}
                key={year}
              >
                <strong>{mil(amount)}</strong>
                <span
                  className="hm-intel-column-bar"
                  style={{ height: `${(amount / 600) * 100}%` }}
                />
                <span>{year}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hm-intel-history-close">
          <strong>{change(lastFull.amount, firstYear.amount)}</strong>
          <div>
            <p>
              Nominal change in HVAC-specific federal service obligations, FY
              {firstYear.year} to FY{lastFull.year}.
            </p>
            <h3>Make the next chapter of your growth a deliberate one.</h3>
          </div>
        </div>
        <br />
        <p className="hm-intel-note">
          <i>Sources:</i>{" "}
          <a href={d.sources.usaspending} target="_blank" rel="noreferrer">
            USAspending.gov, retrieved Dec. 11, 2026 ↗
          </a>
          <i>
            . Contract obligations, nominal dollars. HVAC-specific services =
            PSCs J041, N041, Z1NB and Z2NB, a floor that excludes HVAC work
            coded by building type or bundled into base operations contracts.
            NAICS 238220 includes plumbing. FY2026 preliminary due to DoD's
            90-day reporting delay.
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
              Some of your next customers may already be on your service route.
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
            <OpportunitySlide key={slide.label} {...{ slide, index }} />
          ))}
        </div>
        <div className="hm-intel-buyer-focus">
          <div className="hm-intel-buyer-grid">
            <h3>
              The agencies with the biggest HVAC budgets aren't necessarily your
              firm's best buyers.
            </h3>
            <div className="hm-intel-buyer-copy">
              <Bars rows={d.agencies} format={mil} />
              <p>
                Defense and Veterans Affairs together accounted for about 76% of
                FY2025 federal trade-contractor obligations. But some of the
                most attractive buyers are far smaller: USDA's Agricultural
                Research Service, Customs and Border Protection, GSA's Public
                Buildings Service, the Bureau of Prisons and the National Park
                Service each sent well over 90% of their recent HVAC and
                trade-contractor dollars to small businesses.
              </p>
              <p>
                Highmark identifies the specific facilities and buyers whose
                requirements match your licenses, service radius, capacity and
                certifications. And we form relationships with those facilities
                and buyers on your behalf. That intersection is where your most
                commercially attractive opportunities tend to emerge, as you may be
                beginning to see.
              </p>
            </div>
          </div>
          <div className="hm-intel-buyer-grid">
            <h3>Closer to home.</h3>
            <div className="hm-intel-buyer-copy">
              <Bars rows={d.regions} format={mil} />
              <p>
                Federal trade-contractor obligations in the Southwest, FY2025
                and FY2026 combined. Small businesses received more than 9 in 10
                of those dollars in every region shown. Southern California is
                by far the deepest pool, anchored by Navy, Air Force and VA
                facilities, while Nevada and Utah are best pursued as part of a
                wider Southwest territory rather than on their own.
              </p>
            </div>
          </div>
          <div className="hm-intel-buyer-close">
            <p>
              Knowing where the government spends its money is always
              informative.
            </p>

            <p>
              Knowing where your business is best positioned to win it is
              actionable intelligence.
            </p>

            <p>
              Business intelligence, transformed into power<small>...</small>{" "}
              held under complete strategic control<small>...</small> and
              exercised with total precision
              <small>...</small>
            </p>

            <p>
              <strong>
                <b style={{ fontSize: "38.54px", fontWeight: "500" }}>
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
          Same certification.
          <br />
          Same program.
          <br />
          Different results.
        </h2>
        <div className="hm-intel-position-grid">
          <div className="hm-intel-position-lead">
            <p>
              Public contract records tell the story plainly. In FY2025 and
              FY2026, {d.sdvosb.firms} different firms in total won federal HVAC and
              mechanical contracts set aside for service-disabled veteran-owned
              small businesses. On paper, many of those firms look nearly
              interchangeable: doing the same kind of work, having the same
              certifications, the same size standard, competing for the same
              set-asides. Yet their federal results couldn't be more different.
              The top five each won between ${d.sdvosb.top5LowM.toFixed(1)}{" "}
              million and ${d.sdvosb.top5HighM.toFixed(1)} million in new awards.
              Around half, conversely, had won less than $
              {d.sdvosb.medianPerFirm.toLocaleString()}.
              And those are only the firms that won anything at all. Other
              set-aside programs show how many never do. According to{" "}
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
              Perhaps you, too, then, are someone who has registered their
              business in SAM.gov and eagerly earned an 8(a), WOSB, HUBZone or
              SDVOSB certification, and yet was surprised to not be winning
              much more than before, if not nearly at all in some cases. To be
              frank, one's eligibility alone doesn't build their pipeline or
              make a proposal competitive. A strategy designed to identify and
              pursue the right requirements does.
            </p>
            <p>
              The real difference between where your business is and where you
              want it to be may not lie in having more technicians, more trucks
              or another certification. It may lie in what your business does
              with the advantages it already has, and how; such as, for example,
              by winning the right federal service contracts while those
              opportunities continue to surface unseen; as if emerging right
              under your proverbial nose. Highmark keeps its eyes on the
              market for you, and helps position not only your bids, but your
              company itself in the eyes of the contracting officer and other
              key figures.
            </p>
          </div>
          <div className="hm-intel-position-steps">
            {[
              [
                "01.",
                "The right requirements.",
                "Qualify maintenance, repair and replacement requirements against your licenses, response radius, bonding capacity and certifications.",
              ],
              [
                "02.",
                "At the right times.",
                "Track forecasts, expiring five-year service contracts and sources sought notices before the solicitation posts.",
              ],
              [
                "03.",
                "In the right contexts.",
                "Know the facility, the incumbent and the set-aside channel, and decide whether to prime, team or subcontract.",
              ],
              [
                "04.",
                "In the right ways.",
                "Price wage determinations correctly and translate your field experience into a compliant, differentiated proposal.",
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
          Begin bringing those elements together with Highmark today. Give the
          qualifications you have earned a strategy worthy of the business you
          have so painstakingly built.
        </p>
      </section>
      <section
        className="hm-intel-objections"
        aria-labelledby="hm-intel-objections-title"
      >
        <div className="hm-intel-kicker">04. / Before you decide</div>
        <h2 id="hm-intel-objections-title">
          What keeps capable HVAC firms out.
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
          backgroundImage: `linear-gradient(90deg,rgba(0,0,0,.65),rgba(0,0,0,.88)),url("/images/hvac-image-3.webp")`,
        }}
      >
        <div>
          <div className="hm-intel-kicker">05. / Your next opportunity</div>
          <h2>
            Imagine your federal results finally reflecting the capabilities of
            the business you have built.
          </h2>
          <p>
            Whether you have yet to win your first federal award or your
            existing federal portfolio falls short of your ambitions, discover
            how much of your competitive potential may already be within reach.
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
