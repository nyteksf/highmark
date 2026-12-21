import { Link } from "react-router-dom";
import "../styles/team.css";

// Built-in placeholder portrait, so nothing has to be uploaded until the real
// headshots are ready. To use a real photo, put it in /public/images/team/
// (portrait crop, about 880x1100 px) and set photo: "/images/team/joe.jpg".
const PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 300"><rect width="240" height="300" fill="#1a1a1a"/><circle cx="120" cy="118" r="48" fill="#2e2e2e"/><path d="M28 300c6-62 44-96 92-96s86 34 92 96z" fill="#2e2e2e"/></svg>',
  );

const HEADING = {
  eyebrow: "HIGHMARK / PEOPLE",
  title: "Who you are working with.",
  intro:
    "Highmark is a two-person firm. Every client works with both of us directly, and we've got your back from the first market review through to the final proposal.",
};

const TEAM = [
  {
    name: "Joe Coviello",
    role: "Founder",
    bio: [
      <>
        Joe built Highmark's market intelligence from the ground up. He pulls
        and analyzes the federal award data himself, tracking who wins IT and
        HVAC work across Nevada, Arizona, Southern California and Utah, what
        they win it for and which contract vehicles they win it through, then
        turns it into a pursuit plan an owner, just like yourself, can act
        upon. You can see that work on our{" "}
        <Link to="/industries/it">IT</Link> and{" "}
        <Link to="/industries/hvac">HVAC</Link> pages.
      </>,
      "With that in mind, before Highmark, Joe worked in off-market real estate acquisitions: digging through public records for distressed and overlooked properties, valuing them, writing the outreach, cold calling owners and negotiating offers directly. Federal contracting rewards the same discipline. Find the opportunity before the crowd does, know what it's worth, and go after it with a plan.",
      "He spent a little over two years studying federal acquisition before founding Highmark, and as an owner-operator of his own Nevada businesses, he measures every pursuit the way a client does: simply by whether it pays.",
    ],
    photo: "/images/joeproportrait.webp",
    email: "joe@highmarkservice.com",
    location: "Las Vegas, NV",
  },
  {
    name: "Israell Isaac",
    role: "Partner, Client Relations",
    bio: [
      "Israell is the first person you're likely to speak with at Highmark. He handles new inquiries and most day-to-day questions, with a commitment to acknowledging every request within one business day. He's finishing training across Highmark's research and pricing work as the firm grows. He's fluent in English and French, works from Montreal, and he is a musician outside the office.",
    ],
    photo: "/images/israellportrait2.webp",
    email: "israell@highmarkservice.com",
    location: "Montreal (Quebec, Canada)",
  },
];

export default function Team() {
  return (
    <section className="hm-team" id="team">
      <div className="hm-team-heading">
        <div className="hm-team-eyebrow">{HEADING.eyebrow}</div>
        <h2>{HEADING.title}</h2>
        <p>{HEADING.intro}</p>
      </div>

      <div className="hm-team-grid">
        {TEAM.map((person, i) => (
          <article className="hm-team-member" key={person.name}>
            <span className="hm-team-number">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="hm-team-body">
              <img
                className="hm-team-photo"
                src={person.photo || PLACEHOLDER}
                alt={`${person.name}, ${person.role}, Highmark Government Services`}
                loading="lazy"
                onError={(e) => {
                  // If a real photo path is wrong, fall back to the placeholder
                  // instead of showing a broken image.
                  if (e.currentTarget.src !== PLACEHOLDER)
                    e.currentTarget.src = PLACEHOLDER;
                }}
              />
              <div className="hm-team-copy">
                <h3>{person.name}</h3>
                <p className="hm-team-role">{person.role}</p>
                {person.bio.map((para, j) => (
                  <p className="hm-team-bio" key={j}>
                    {para}
                  </p>
                ))}
                <ul className="hm-team-contact">
                  {person.email && (
                    <li>
                      <a href={`mailto:${person.email}`}>{person.email}</a>
                    </li>
                  )}
                  {person.phone && (
                    <li>
                      <a href={`tel:${person.phone.replace(/[^\d+]/g, "")}`}>
                        {person.phone}
                      </a>
                    </li>
                  )}
                  {person.location && <li>{person.location}</li>}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
