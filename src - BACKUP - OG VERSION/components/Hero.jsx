export default function Hero() {
  return (
    <section className="hero-section home">
      <div className="wrap-h home-hero">
        <div className="headings-middle">
          <div className="flex-home">
            <div>
              <div>
                <h1 className="h1 hero-home">Gov’t.</h1>
              </div>
            </div>
            <div>
              <div>
                <h1 className="h1 hero-home">Services</h1>
              </div>
            </div>
          </div>
        </div>
        <div className="left-box">
          <div className="left-box-wrap">
            <div className="title-desc-box">
              <div className="title-hero">
                Federal contracting intelligence
                <br />
                and strategic business development
              </div>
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
                  alt="Arrow Diagonal, svg, white"
                  src="/images/b773f4789d1d.svg"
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
