export default function Hero() {
  return (
    <section className="hero-section home">
      <div className="wrap-h home-hero">
        <div className="headings-middle">
          <div className="flex-home">
            <div>
              <div>
                <div className="h1 hero-home">Gov’t.</div>
              </div>
            </div>
            <div>
              <div>
                <div className="h1 hero-home">Services</div>
              </div>
            </div>
          </div>
        </div>
        <div className="left-box">
          <div className="left-box-wrap">
            <div className="title-desc-box">
              {/* The page's one H1, so search engines read what Highmark
                  does. "Gov't." and "Services" above are large display text,
                  not headings. Their look comes from their classes, so
                  swapping the tags changed nothing on screen. */}
              <h1 className="title-hero">
                Federal business development
                <br />
                for HVAC and IT firms
              </h1>
              <div className="small-txt-basic hero">
                We help established businesses that are underperforming
                federally to identify, pursue and compete for government
                contracts through market intelligence, marketing, capture
                strategy and proposal development.
              </div>
            </div>
            <a
              className="button-cta filled_button w-inline-block hero-cta"
              href="#capabilities"
            >
              <div className="txt-box red">
                <div className="text-block-3">Explore capabilities</div>
              </div>
              <div className="arrow-box red">
                <img
                  alt=""
                  src="/images/b773f4789d1d.svg" width="25" height="25"
                />
              </div>
            </a>
          </div>
          <div className="scroll-down-cap">
            <div className="caption-hero">Scroll Down</div>
          </div>
        </div>
      </div>
    </section>
  );
}
