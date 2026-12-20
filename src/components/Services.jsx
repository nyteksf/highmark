import { Link } from "react-router-dom";

// Pre-footer panels: one per industry, each going straight to its
// intelligence page. The stat lines are short versions of the ones on the
// Industries index (STATS in src/pages/Industries.jsx); update both together.
export default function Services() {
  return (
    <section className="industries-surfaces" id="services">
      <div className="pre-footer-wrapper">
        <div className="flex-prefooter">
          <Link
            className="industries-box tabl-mob w-inline-block"
            to="/industries/it"
          >
            <div className="content-wrapper">
              <div>
                <div className="industries-headline">IT</div>
              </div>

              <div className="small-txt-basic">
                <div className="last-texts">
                  2,593 small firms won set-aside IT contracts in FY2025 and
                  FY2026. The bottom half shared less than 2% of the money.
                </div>
              </div>
            </div>

            <div className="overlay-background pre-footer"></div>

            <div className="background-box-pre">
              <img
                alt="Illuminated highway interchange viewed from above."
                className="image"
                sizes="(max-width: 767px) 100vw, 50vw"
                src="/images/it-interchange.webp"
              />
            </div>
          </Link>

          <Link
            className="surfaces-box tabl-mob w-inline-block"
            to="/industries/hvac"
          >
            <div className="content-wrapper">
              <div>
                <div className="industries-headline">HVAC</div>
              </div>

              <div className="small-txt-basic">
                <div className="last-texts">
                  1,403 small firms won set-aside HVAC and plumbing contracts in FY2025 and
                  FY2026, in a trade the government spends over $1 billion a
                  year on. Half of them won less than $93,000 across both
                  years.
                </div>
              </div>
            </div>

            <div className="overlay-background pre-footer"></div>

            <div className="background-box-pre">
              <img
                alt="Office building from below."
                className="image"
                sizes="(max-width: 767px) 100vw, 50vw"
                src="/images/officebuilding.webp"
              />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
