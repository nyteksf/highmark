export default function Services() {
  return (
    <section className="industries-surfaces" id="services">
      <div className="pre-footer-wrapper">
        <div className="flex-prefooter">
          <a
            className="industries-box tabl-mob w-inline-block"
            href="/industries"
          >
            <div className="content-wrapper">
              <div>
                <div className="industries-headline">Industries</div>
              </div>

              <div className="small-txt-basic">
                <div className="last-texts">
                  Explore the federal marketplace specific to your industry,
                  your capabilities and your commercial ambitions.
                </div>
              </div>
            </div>

            <div className="overlay-background pre-footer"></div>

            <div className="background-box-pre">
              <img
                alt="Office building from below."
                className="image"
                sizes="100vw"
                src="/images/officebuilding.jpg"
              />
            </div>
          </a>

          <a className="surfaces-box tabl-mob w-inline-block" href="/solutions">
            <div className="content-wrapper">
              <div>
                <div className="industries-headline">Solutions</div>
              </div>

              <div className="small-txt-basic">
                <div className="last-texts">
                  From securing your first federal contract to expanding an
                  established government portfolio.
                </div>
              </div>
            </div>

            <div className="overlay-background pre-footer"></div>

            <div className="background-box-pre">
              <img
                alt="Illuminated highway interchange viewed from above."
                className="image"
                sizes="100vw"
                src="/images/solutions-interchange.png"
              />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
