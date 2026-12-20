import { Link } from "react-router-dom";
import "../styles/capabilities.css";

const capabilities = [
  {
    number: "01",
    title: "Market Intelligence",
    description:
      "Federal spending analysis, procurement trends and identification of commercially viable markets. We identify who buys what you sell, how they buy it and whose attention you need to earn. Opportunity begins with knowing where to look.",
    icon: "radar",
  },
  {
    number: "02",
    title: "Competitive Intelligence",
    description:
      "Incumbent analysis, historical awards, pricing intelligence and competitive positioning. A profitable bidding strategy is built on evidence, not arbitrary markups or instinct alone. Winning at the expense of profitability is not a winning strategy.",
    icon: "chart",
  },
  {
    number: "03",
    title: "Opportunity Qualification",
    description:
      "Rigorous evaluation of contract requirements, eligibility, competitive conditions and commercial viability. We look beyond whether you can perform a contract to whether it is worth pursuing, when to pursue it and how to position yourself to win it.",
    icon: "checklist",
  },
  {
    number: "04",
    title: "Capture Strategy",
    description:
      "Early engagement, competitive positioning, strategic partnerships and pursuit planning. From Sources Sought to contract award, with a long-term strategy encompassing recompetes and eligible sole-source opportunities. The competition begins long before the bidding does.",
    icon: "target",
  },
  {
    number: "05",
    title: "Proposal Development",
    description:
      "Meticulous solicitation analysis and development of compliant, persuasive and professionally designed proposals. Working alongside your business, we seek to make each submission the culmination of a well-developed pursuit, not the first introduction of your capabilities to the government.",
    icon: "document",
  },
  {
    number: "06",
    title: "Marketing & Pipeline",
    description:
      "Capability statements, agency outreach and continuous cultivation of opportunities aligned with your capabilities. Each pursuit should generate intelligence, develop relationships and strengthen your competitive position. Building tomorrow’s pipeline through today’s engagements.",
    icon: "growth",
  },
];

function CapabilityIcon({ type }) {
  const paths = {
    radar: (
      <>
        <circle cx="24" cy="24" r="19" />
        <circle cx="24" cy="24" r="12" />
        <circle cx="24" cy="24" r="5" />
        <path d="M24 2V46M2 24H46" />
        <path className="icon-accent" d="M24 24L40 8" />
        <circle className="icon-accent" cx="35" cy="13" r="2" />
      </>
    ),

    chart: (
      <>
        <path d="M5 5V43H45" />
        <path d="M10 33L19 21L28 27L42 9" />
        <path className="icon-accent" d="M34 9H42V17" />
        <path d="M10 38H42" opacity=".3" />
      </>
    ),

    checklist: (
      <>
        <rect x="9" y="5" width="31" height="39" rx="2" />
        <path className="icon-accent" d="M14 15L17 18L23 11" />
        <path className="icon-accent" d="M14 27L17 30L23 23" />
        <path d="M27 15H35M27 27H35M14 37H35" />
      </>
    ),

    target: (
      <>
        <circle cx="22" cy="26" r="19" />
        <circle cx="22" cy="26" r="12" />
        <circle cx="22" cy="26" r="5" />
        <path className="icon-accent" d="M22 26L44 4M35 4H44V13" />
      </>
    ),

    document: (
      <>
        <path d="M9 4H29L40 15V44H9Z" />
        <path d="M29 4V15H40M16 23H33M16 29H33M16 35H27" />
        <path className="icon-accent" d="M16 15H23" />
      </>
    ),

    growth: (
      <>
        <path d="M4 44H45" />
        <rect x="7" y="28" width="8" height="16" />
        <rect x="20" y="19" width="8" height="25" />
        <rect className="icon-accent" x="33" y="8" width="8" height="36" />
        <path d="M6 20L19 11L29 13L43 2" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 48 48"
      className="capability-icon"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[type]}
    </svg>
  );
}

export default function Capabilities() {
  return (
    <section className="hm-capabilities" id="capabilities">
      <div className="capabilities-heading">
        <div className="capabilities-eyebrow">HIGHMARK / CAPABILITIES</div>

        <h2>Intelligence precedes opportunity.</h2>

        <p>
          Strategic federal business development. From market discovery to
          proposal submission.
        </p>

        <Link className="capabilities-link" to="/solutions">
          Find your starting point <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <div className="capabilities-grid">
        {capabilities.map((capability) => (
          <article className="capability-item" key={capability.number}>
            <span className="capability-number">{capability.number}</span>

            <div className="capability-main">
              <CapabilityIcon type={capability.icon} />

              <div className="capability-copy">
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="capabilities-footer">
        <span>HIGHMARK / GOVERNMENT SERVICES</span>
      </div>
    </section>
  );
}
